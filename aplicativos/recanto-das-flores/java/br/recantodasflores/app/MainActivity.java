package br.recantodasflores.app;

import android.Manifest;
import android.app.Activity;
import android.bluetooth.BluetoothAdapter;
import android.bluetooth.BluetoothClass;
import android.bluetooth.BluetoothDevice;
import android.bluetooth.BluetoothManager;
import android.bluetooth.BluetoothSocket;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.pm.PackageManager;
import android.location.LocationManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.util.AtomicFile;
import android.util.Base64;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import org.json.JSONException;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.UUID;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/** Mostra a tela (assets/index.html) e faz a ponte com o Bluetooth e os arquivos do celular. */
public class MainActivity extends Activity {
    private static final UUID SERIAL = UUID.fromString("00001101-0000-1000-8000-00805F9B34FB");
    private static final int PERMISSAO = 1, LIGAR = 2, SALVAR = 3, ABRIR = 4;

    private WebView web;
    private BluetoothAdapter bt;
    private String copia;
    private final ExecutorService fila = Executors.newSingleThreadExecutor();

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        BluetoothManager m = (BluetoothManager) getSystemService(Context.BLUETOOTH_SERVICE);
        bt = m == null ? null : m.getAdapter();

        IntentFilter f = new IntentFilter(BluetoothDevice.ACTION_FOUND);
        f.addAction(BluetoothDevice.ACTION_NAME_CHANGED);
        f.addAction(BluetoothAdapter.ACTION_DISCOVERY_FINISHED);
        if (Build.VERSION.SDK_INT >= 33) registerReceiver(ouvinte, f, Context.RECEIVER_EXPORTED);
        else registerReceiver(ouvinte, f);

        web = new WebView(this);
        web.setBackgroundColor(0xFFC3E3DA);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setTextZoom(100);
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                return true; // o aplicativo nunca sai da própria tela
            }
        });
        web.addJavascriptInterface(new Ponte(), "App");
        setContentView(web);
        web.loadUrl("file:///android_asset/index.html");
    }

    @Override
    protected void onDestroy() {
        unregisterReceiver(ouvinte);
        fila.shutdown();
        web.destroy();
        super.onDestroy();
    }

    @Override
    public void onBackPressed() {
        web.evaluateJavascript("voltar()", new ValueCallback<String>() {
            @Override
            public void onReceiveValue(String v) {
                if (!"true".equals(v)) moveTaskToBack(true);
            }
        });
    }

    // ---------- avisos para a tela ----------

    private void avisa(final JSONObject o) {
        runOnUiThread(new Runnable() {
            @Override
            public void run() {
                if (!isDestroyed()) web.evaluateJavascript("bt(" + o + ")", null);
            }
        });
    }

    private void avisa(String tipo, String texto) {
        try {
            avisa(new JSONObject().put("t", tipo).put("m", texto));
        } catch (JSONException e) {
            throw new IllegalStateException(e);
        }
    }

    // ---------- procurar impressoras ----------

    private boolean tem(String p) {
        return checkSelfPermission(p) == PackageManager.PERMISSION_GRANTED;
    }

    private boolean podeConectar() {
        return Build.VERSION.SDK_INT < 31 || tem(Manifest.permission.BLUETOOTH_CONNECT);
    }

    private void procurar() {
        if (bt == null) {
            avisa("erro", "Este celular não tem Bluetooth.");
            return;
        }
        String[] p = Build.VERSION.SDK_INT >= 31
                ? new String[]{Manifest.permission.BLUETOOTH_CONNECT, Manifest.permission.BLUETOOTH_SCAN}
                : new String[]{Manifest.permission.ACCESS_FINE_LOCATION};
        for (String x : p) {
            if (!tem(x)) {
                requestPermissions(p, PERMISSAO);
                return;
            }
        }
        listar();
    }

    private void listar() {
        try {
            if (!podeConectar()) {
                avisa("permissao", "");
                return;
            }
            if (!bt.isEnabled()) {
                startActivityForResult(new Intent(BluetoothAdapter.ACTION_REQUEST_ENABLE), LIGAR);
                return;
            }
            for (BluetoothDevice d : bt.getBondedDevices()) achou(d);
            if (bt.isDiscovering()) bt.cancelDiscovery();
            if (Build.VERSION.SDK_INT < 31 && Build.VERSION.SDK_INT >= 28) {
                LocationManager l = (LocationManager) getSystemService(Context.LOCATION_SERVICE);
                if (l != null && !l.isLocationEnabled()) avisa("local", "");
            }
            if (!bt.startDiscovery()) avisa("fim", "");
        } catch (SecurityException e) {
            avisa("permissao", "");
        }
    }

    private void achou(BluetoothDevice d) {
        try {
            String n = d.getName();
            if (n == null || n.trim().isEmpty()) return;
            BluetoothClass c = d.getBluetoothClass();
            avisa(new JSONObject().put("t", "achou").put("nome", n).put("end", d.getAddress())
                    .put("pareada", d.getBondState() == BluetoothDevice.BOND_BONDED)
                    .put("le", d.getType() == BluetoothDevice.DEVICE_TYPE_LE)
                    .put("imp", c != null && c.getMajorDeviceClass() == BluetoothClass.Device.Major.IMAGING));
        } catch (JSONException e) {
            throw new IllegalStateException(e);
        } catch (SecurityException e) {
            avisa("permissao", "");
        }
    }

    private final BroadcastReceiver ouvinte = new BroadcastReceiver() {
        @Override
        @SuppressWarnings("deprecation")
        public void onReceive(Context c, Intent i) {
            if (BluetoothAdapter.ACTION_DISCOVERY_FINISHED.equals(i.getAction())) {
                avisa("fim", "");
                return;
            }
            BluetoothDevice d = i.getParcelableExtra(BluetoothDevice.EXTRA_DEVICE);
            if (d != null) achou(d);
        }
    };

    @Override
    public void onRequestPermissionsResult(int cod, String[] p, int[] r) {
        if (cod == PERMISSAO) listar();
    }

    // ---------- imprimir ----------

    private void mandar(String end, byte[] dados) {
        BluetoothSocket s = null;
        try {
            if (bt == null || !bt.isEnabled()) {
                avisa("falhou", "O Bluetooth está desligado.");
                return;
            }
            BluetoothDevice d = bt.getRemoteDevice(end);
            bt.cancelDiscovery();
            if (d.getBondState() != BluetoothDevice.BOND_BONDED && d.createBond()) {
                // espera a pessoa confirmar o pareamento na janela do Android
                for (int i = 0; i < 80 && d.getBondState() != BluetoothDevice.BOND_BONDED; i++) {
                    Thread.sleep(500);
                    if (i > 6 && d.getBondState() == BluetoothDevice.BOND_NONE) break;
                }
            }
            s = conectar(d);
            OutputStream o = s.getOutputStream();
            for (int i = 0; i < dados.length; i += 512) {
                o.write(dados, i, Math.min(512, dados.length - i));
                o.flush();
                Thread.sleep(5);
            }
            Thread.sleep(1000 + dados.length / 20); // dá tempo de tudo chegar antes de desligar
            avisa("impresso", "");
        } catch (SecurityException e) {
            avisa("permissao", "");
        } catch (IOException e) {
            avisa("falhou", "Não consegui falar com a impressora.");
        } catch (InterruptedException e) {
            avisa("falhou", "A impressão foi interrompida.");
        } finally {
            fechar(s);
        }
    }

    private BluetoothSocket conectar(BluetoothDevice d) throws IOException {
        IOException erro = null;
        for (int t = 0; t < 3; t++) {
            BluetoothSocket s = null;
            try {
                if (t == 0) s = d.createRfcommSocketToServiceRecord(SERIAL);
                else if (t == 1) s = d.createInsecureRfcommSocketToServiceRecord(SERIAL);
                else s = (BluetoothSocket) d.getClass().getMethod("createRfcommSocket", int.class).invoke(d, 1);
                s.connect();
                return s;
            } catch (IOException e) {
                erro = e;
                fechar(s);
            } catch (ReflectiveOperationException e) {
                break;
            }
        }
        throw erro == null ? new IOException("sem conexão") : erro;
    }

    private static void fechar(BluetoothSocket s) {
        if (s != null) try {
            s.close();
        } catch (IOException ignorado) {
            // já estava fechado
        }
    }

    // ---------- cópia de segurança ----------

    @Override
    protected void onActivityResult(int cod, int res, Intent i) {
        if (cod == LIGAR) {
            if (res == RESULT_OK) listar();
            else avisa("erro", "Ligue o Bluetooth para achar a impressora.");
            return;
        }
        Uri u = res == RESULT_OK && i != null ? i.getData() : null;
        if (u == null) return;
        try {
            if (cod == SALVAR && copia != null) {
                try (OutputStream o = getContentResolver().openOutputStream(u, "wt")) {
                    o.write(copia.getBytes(StandardCharsets.UTF_8));
                }
                avisa("aviso", "Cópia salva.");
            } else if (cod == ABRIR) {
                try (InputStream e = getContentResolver().openInputStream(u)) {
                    avisa("copia", texto(e));
                }
            }
        } catch (IOException | RuntimeException e) {
            avisa("aviso", "Não consegui usar esse arquivo.");
        }
    }

    private static String texto(InputStream e) throws IOException {
        ByteArrayOutputStream o = new ByteArrayOutputStream();
        byte[] b = new byte[8192];
        for (int n; (n = e.read(b)) > 0; ) o.write(b, 0, n);
        return new String(o.toByteArray(), StandardCharsets.UTF_8);
    }

    // ---------- o que a tela pode chamar ----------

    public class Ponte {
        private AtomicFile arquivo(String c) {
            if (!c.matches("[a-z]{1,20}")) throw new IllegalArgumentException(c);
            return new AtomicFile(new File(getFilesDir(), c + ".json"));
        }

        @JavascriptInterface
        public String ler(String c) {
            try (InputStream e = arquivo(c).openRead()) {
                return texto(e);
            } catch (IOException e) {
                return "";
            }
        }

        @JavascriptInterface
        public boolean gravar(String c, String json) {
            AtomicFile a = arquivo(c);
            FileOutputStream o = null;
            try {
                o = a.startWrite();
                o.write(json.getBytes(StandardCharsets.UTF_8));
                a.finishWrite(o);
                return true;
            } catch (IOException e) {
                a.failWrite(o);
                return false;
            }
        }

        @JavascriptInterface
        public String inicio() {
            try (InputStream e = getAssets().open("inicio.json")) {
                return texto(e);
            } catch (IOException e) {
                return "{}";
            }
        }

        @JavascriptInterface
        public void procurar() {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    MainActivity.this.procurar();
                }
            });
        }

        @JavascriptInterface
        public void imprimir(final String end, String b64) {
            final byte[] dados = Base64.decode(b64, Base64.DEFAULT);
            fila.execute(new Runnable() {
                @Override
                public void run() {
                    mandar(end, dados);
                }
            });
        }

        @JavascriptInterface
        public void salvarCopia(String json, String nome) {
            copia = json;
            documento(new Intent(Intent.ACTION_CREATE_DOCUMENT).putExtra(Intent.EXTRA_TITLE, nome).setType("application/json"), SALVAR);
        }

        @JavascriptInterface
        public void abrirCopia() {
            documento(new Intent(Intent.ACTION_OPEN_DOCUMENT).setType("*/*"), ABRIR);
        }

        private void documento(final Intent i, final int cod) {
            i.addCategory(Intent.CATEGORY_OPENABLE);
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    try {
                        startActivityForResult(i, cod);
                    } catch (RuntimeException e) {
                        MainActivity.this.avisa("aviso", "Este celular não abriu a tela de arquivos.");
                    }
                }
            });
        }
    }
}
