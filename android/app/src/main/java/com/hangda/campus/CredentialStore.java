package com.hangda.campus;

import android.content.Context;
import android.content.SharedPreferences;
import android.security.keystore.KeyGenParameterSpec;
import android.security.keystore.KeyProperties;
import android.util.Base64;
import org.json.JSONObject;
import java.nio.charset.StandardCharsets;
import java.security.KeyStore;
import javax.crypto.Cipher;
import javax.crypto.KeyGenerator;
import javax.crypto.SecretKey;
import javax.crypto.spec.GCMParameterSpec;

final class CredentialStore {
    private static final String PREF = "cauc_cred_secure";
    private static final String KEY_BLOB = "blob";
    private static final String KEY_ALIAS = "cauc_campus_cred_v1";
    private static final String ANDROID_KEYSTORE = "AndroidKeyStore";
    private static final String TRANSFORMATION = "AES/GCM/NoPadding";
    private static final int GCM_TAG_BITS = 128;

    private CredentialStore() {}

    private static SharedPreferences prefs(Context ctx) {
        return ctx.getApplicationContext().getSharedPreferences(PREF, Context.MODE_PRIVATE);
    }

    private static SecretKey getOrCreateKey() throws Exception {
        KeyStore ks = KeyStore.getInstance(ANDROID_KEYSTORE);
        ks.load(null);
        java.security.Key existing = ks.getKey(KEY_ALIAS, null);
        if (existing instanceof SecretKey) return (SecretKey) existing;
        KeyGenerator kg = KeyGenerator.getInstance(KeyProperties.KEY_ALGORITHM_AES, ANDROID_KEYSTORE);
        kg.init(new KeyGenParameterSpec.Builder(
                KEY_ALIAS,
                KeyProperties.PURPOSE_ENCRYPT | KeyProperties.PURPOSE_DECRYPT)
                .setBlockModes(KeyProperties.BLOCK_MODE_GCM)
                .setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE)
                .setKeySize(256)
                .build());
        return kg.generateKey();
    }

    static synchronized boolean save(Context ctx, String sid, String pwd) {
        if (ctx == null || sid == null || sid.isEmpty() || pwd == null || pwd.isEmpty()) return false;
        try {
            JSONObject obj = new JSONObject();
            obj.put("sid", sid);
            obj.put("pwd", pwd);
            byte[] plain = obj.toString().getBytes(StandardCharsets.UTF_8);
            Cipher cipher = Cipher.getInstance(TRANSFORMATION);
            cipher.init(Cipher.ENCRYPT_MODE, getOrCreateKey());
            byte[] iv = cipher.getIV();
            byte[] ct = cipher.doFinal(plain);
            String packed = Base64.encodeToString(iv, Base64.NO_WRAP)
                    + "." + Base64.encodeToString(ct, Base64.NO_WRAP);
            return prefs(ctx).edit().putString(KEY_BLOB, packed).commit();
        } catch (Throwable ignored) {
            return false;
        }
    }

    static synchronized String[] load(Context ctx) {
        if (ctx == null) return null;
        try {
            String packed = prefs(ctx).getString(KEY_BLOB, null);
            if (packed == null || packed.isEmpty()) return null;
            int dot = packed.indexOf('.');
            if (dot <= 0) return null;
            byte[] iv = Base64.decode(packed.substring(0, dot), Base64.NO_WRAP);
            byte[] ct = Base64.decode(packed.substring(dot + 1), Base64.NO_WRAP);
            KeyStore ks = KeyStore.getInstance(ANDROID_KEYSTORE);
            ks.load(null);
            java.security.Key k = ks.getKey(KEY_ALIAS, null);
            if (!(k instanceof SecretKey)) return null;
            Cipher cipher = Cipher.getInstance(TRANSFORMATION);
            cipher.init(Cipher.DECRYPT_MODE, (SecretKey) k, new GCMParameterSpec(GCM_TAG_BITS, iv));
            byte[] plain = cipher.doFinal(ct);
            JSONObject obj = new JSONObject(new String(plain, StandardCharsets.UTF_8));
            String sid = obj.optString("sid", "");
            String pwd = obj.optString("pwd", "");
            if (sid.isEmpty() || pwd.isEmpty()) return null;
            return new String[] { sid, pwd };
        } catch (Throwable ignored) {
            return null;
        }
    }

    static synchronized void clear(Context ctx) {
        if (ctx == null) return;
        try {
            prefs(ctx).edit().remove(KEY_BLOB).apply();
        } catch (Throwable ignored) {}
    }
}
