package com.critica.app;
import android.app.Activity;
import android.graphics.Color;
import android.os.Bundle;
import android.view.Window;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
public class MainActivity extends Activity {
  WebView w;
  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    Window win = getWindow();
    win.setStatusBarColor(Color.parseColor("#0a1322"));
    win.setNavigationBarColor(Color.parseColor("#0a1322"));
    w = new WebView(this);
    w.setBackgroundColor(Color.parseColor("#0a1322"));
    WebSettings s = w.getSettings();
    s.setJavaScriptEnabled(true);
    s.setDomStorageEnabled(true);
    s.setAllowFileAccess(true);
    s.setAllowFileAccessFromFileURLs(false);
    s.setAllowUniversalAccessFromFileURLs(false);
    s.setSupportZoom(false);
    w.setWebViewClient(new WebViewClient() {
      @Override public boolean shouldOverrideUrlLoading(WebView v, String url) {
        if (url.startsWith("http") || url.startsWith("mailto:")) {
          try { startActivity(new android.content.Intent(android.content.Intent.ACTION_VIEW, android.net.Uri.parse(url))); } catch (Exception e) {}
          return true;
        }
        return false;
      }
    });
    setContentView(w);
    w.loadUrl("file:///android_asset/www/index.html");
  }
  @Override public void onBackPressed() {
    w.evaluateJavascript("(function(){var h=location.hash;if(document.getElementById('qxd')||document.getElementById('rsd')){return 'x'}if(h&&h!=='#'&&h!=='#/'){history.back();return 'b'}return 'n'})()", new android.webkit.ValueCallback<String>() {
      public void onReceiveValue(String v) { if (v != null && v.contains("n")) MainActivity.super.onBackPressed(); }
    });
  }
}
