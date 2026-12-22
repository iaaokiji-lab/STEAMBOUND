package com.steambound.smoke;

import android.accessibilityservice.AccessibilityServiceInfo;
import android.app.Activity;
import android.app.Instrumentation;
import android.app.UiAutomation;
import android.graphics.Bitmap;
import android.graphics.Rect;
import android.os.Bundle;
import android.os.ParcelFileDescriptor;
import android.os.SystemClock;
import android.view.InputDevice;
import android.view.KeyEvent;
import android.view.MotionEvent;
import android.view.accessibility.AccessibilityNodeInfo;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.nio.charset.StandardCharsets;

public final class SmokeDriver extends Instrumentation {
    private static final String GAME = "com.steambound.game";
    private static final int WAIT_MS = 25_000;

    private UiAutomation automation;
    private String phase;

    @Override
    public void onCreate(Bundle arguments) {
        super.onCreate(arguments);
        phase = arguments.getString("phase", "debug");
        start();
    }

    @Override
    public void onStart() {
        Bundle result = new Bundle();
        try {
            automation = getUiAutomation();
            AccessibilityServiceInfo info = automation.getServiceInfo();
            info.flags |= AccessibilityServiceInfo.FLAG_REPORT_VIEW_IDS
                    | AccessibilityServiceInfo.FLAG_INCLUDE_NOT_IMPORTANT_VIEWS;
            automation.setServiceInfo(info);

            switch (phase) {
                case "baseline":
                    enterNewGame();
                    back();
                    tap("pause-menu", "Voltar ao menu");
                    await("btn-continue", "Continuar");
                    break;
                case "upgrade":
                    await("btn-play", "Jogar");
                    screenshot("01-menu");
                    capturePerformance("menu");
                    tap("btn-continue", "Continuar");
                    testLifecycle();
                    break;
                case "debug":
                    await("btn-play", "Jogar");
                    screenshot("01-menu");
                    capturePerformance("menu");
                    enterNewGame();
                    testLifecycle();
                    break;
                default:
                    throw new IllegalArgumentException("Fase de teste desconhecida: " + phase);
            }
            result.putString("steam_result", "PASS");
            finish(Activity.RESULT_OK, result);
        } catch (Exception | AssertionError error) {
            result.putString("steam_result", "FAIL");
            result.putString("diagnostic", error.toString());
            try {
                screenshot("failure-" + phase);
            } catch (Exception screenshotError) {
                result.putString("screenshot", screenshotError.toString());
            }
            finish(Activity.RESULT_CANCELED, result);
        }
    }

    private void enterNewGame() {
        tap("btn-play", "Jogar");
        tap("story-skip", "Pular");
        tap("brief-start", "Iniciar Defesa");
        await("btn-wave", "Iniciar onda 1");
    }

    private void testLifecycle() throws IOException {
        await("btn-wave", "Iniciar onda 1");
        screenshot("02-batalha");
        capturePerformance("battle");
        back();
        await("pause-menu", "Voltar ao menu");
        screenshot("03-pausa");
        tap("pause-resume", "Continuar");
        await("btn-wave", "Iniciar onda 1");

        key(KeyEvent.KEYCODE_HOME);
        waitForFocus(false);
        shell("am start -W -n " + GAME + "/.MainActivity");
        await("pause-menu", "Voltar ao menu");
        screenshot("04-retorno");
        capturePerformance("return");

        tap("pause-menu", "Voltar ao menu");
        await("btn-play", "Jogar");
        back();
        SystemClock.sleep(350);
        await("btn-play", "Jogar");
        SystemClock.sleep(2200);
        back();
        back();
        waitForFocus(false);
    }

    private void waitForFocus(boolean expected) {
        long until = SystemClock.uptimeMillis() + WAIT_MS;
        do {
            AccessibilityNodeInfo root = automation.getRootInActiveWindow();
            if (root != null) {
                boolean gameFocused = GAME.equals(String.valueOf(root.getPackageName()));
                if (gameFocused == expected) return;
            }
            SystemClock.sleep(200);
        } while (SystemClock.uptimeMillis() < until);
        throw new AssertionError("Foco da janela não mudou como esperado.");
    }

    private void tap(String id, String label) {
        Rect bounds = await(id, label);
        long time = SystemClock.uptimeMillis();
        touch(time, MotionEvent.ACTION_DOWN, bounds.centerX(), bounds.centerY());
        touch(time, MotionEvent.ACTION_UP, bounds.centerX(), bounds.centerY());
    }

    private Rect await(String id, String label) {
        long until = SystemClock.uptimeMillis() + WAIT_MS;
        do {
            AccessibilityNodeInfo root = automation.getRootInActiveWindow();
            if (root != null && GAME.equals(String.valueOf(root.getPackageName()))) {
                Rect bounds = find(root, id, label);
                if (bounds != null) return bounds;
            }
            SystemClock.sleep(200);
        } while (SystemClock.uptimeMillis() < until);
        throw new AssertionError("Controle indisponível: " + label + " (" + id + ")");
    }

    private Rect find(AccessibilityNodeInfo node, String id, String label) {
        String resource = node.getViewIdResourceName();
        if (node.isVisibleToUser() && node.isEnabled()
                && (id.equals(resource) || (resource != null && resource.endsWith("/" + id))
                    || ("android.widget.Button".equals(String.valueOf(node.getClassName()))
                        && (matchesLabel(label, node.getText())
                            || matchesLabel(label, node.getContentDescription()))))) {
            Rect bounds = new Rect();
            node.getBoundsInScreen(bounds);
            if (!bounds.isEmpty()) return bounds;
        }
        for (int i = 0; i < node.getChildCount(); i++) {
            AccessibilityNodeInfo child = node.getChild(i);
            if (child == null) continue;
            Rect bounds = find(child, id, label);
            if (bounds != null) return bounds;
        }
        return null;
    }

    private boolean matchesLabel(String label, CharSequence value) {
        if (value == null) return false;
        String text = value.toString().trim();
        if (text.startsWith("▶")) text = text.substring(1).trim();
        return label.equalsIgnoreCase(text);
    }

    private void touch(long downTime, int action, int x, int y) {
        MotionEvent event = MotionEvent.obtain(downTime, SystemClock.uptimeMillis(), action, x, y, 0);
        event.setSource(InputDevice.SOURCE_TOUCHSCREEN);
        try {
            if (!automation.injectInputEvent(event, true)) throw new AssertionError("Falha ao enviar toque.");
        } finally {
            event.recycle();
        }
    }

    private void back() {
        key(KeyEvent.KEYCODE_BACK);
    }

    private void key(int code) {
        long time = SystemClock.uptimeMillis();
        if (!automation.injectInputEvent(new KeyEvent(time, time, KeyEvent.ACTION_DOWN, code, 0), true)
                || !automation.injectInputEvent(new KeyEvent(time, SystemClock.uptimeMillis(),
                    KeyEvent.ACTION_UP, code, 0), true)) {
            throw new AssertionError("Falha ao enviar tecla " + code);
        }
    }

    private String shell(String command) throws IOException {
        try (ParcelFileDescriptor.AutoCloseInputStream input =
                    new ParcelFileDescriptor.AutoCloseInputStream(automation.executeShellCommand(command));
                ByteArrayOutputStream output = new ByteArrayOutputStream()) {
            byte[] buffer = new byte[1024];
            for (int count; (count = input.read(buffer)) >= 0;) output.write(buffer, 0, count);
            return new String(output.toByteArray(), StandardCharsets.UTF_8);
        }
    }

    private void capturePerformance(String stage) throws IOException {
        // Memória do processo Android e diagnóstico do compositor, não FPS do Canvas.
        writeDiagnostic("meminfo-" + stage, shell("dumpsys meminfo " + GAME));
        writeDiagnostic("gfxinfo-" + stage, shell("dumpsys gfxinfo " + GAME + " framestats"));
    }

    private void writeDiagnostic(String name, String data) throws IOException {
        if (data.trim().isEmpty()) throw new IOException("Diagnóstico vazio: " + name);
        File file = new File(getTargetContext().getCacheDir(), name + ".txt");
        try (FileOutputStream output = new FileOutputStream(file)) {
            output.write(data.getBytes(StandardCharsets.UTF_8));
        }
    }

    private void screenshot(String name) throws IOException {
        Bitmap image = automation.takeScreenshot();
        if (image == null) throw new AssertionError("Captura do Android indisponível.");
        try {
            if ("01-menu".equals(name) && image.getWidth() <= image.getHeight()) {
                throw new AssertionError("O jogo não abriu em paisagem.");
            }
            File file = new File(getTargetContext().getCacheDir(), name + ".png");
            try (FileOutputStream output = new FileOutputStream(file)) {
                if (!image.compress(Bitmap.CompressFormat.PNG, 100, output)) {
                    throw new IOException("Falha ao gravar captura: " + name);
                }
            }
        } finally {
            image.recycle();
        }
    }
}
