package com.hangda.campus;

import java.net.URI;
import java.util.Arrays;
import java.util.HashSet;
import java.util.Locale;
import java.util.Set;

final class HttpAllowlist {
    private static final Set<String> PROBE_HOSTS = new HashSet<>(Arrays.asList(
            "connect.rom.miui.com",
            "test6.ustc.edu.cn",
            "www.tsinghua.edu.cn",
            "www.baidu.com"
    ));

    private HttpAllowlist() {}

    static boolean isAllowed(String rawUrl) {
        if (rawUrl == null || rawUrl.trim().isEmpty()) return false;
        try {
            String scheme = null, host = null;
            try {
                URI u = URI.create(rawUrl.trim());
                scheme = u.getScheme();
                host = u.getHost();
            } catch (IllegalArgumentException ignored) {
                java.net.URL u2 = new java.net.URL(rawUrl.trim());
                scheme = u2.getProtocol();
                host = u2.getHost();
            }
            if (scheme == null) return false;
            String s = scheme.toLowerCase(Locale.ROOT);
            if ("https".equals(s)) return true;
            if (!"http".equals(s)) return false;
            if (host == null || host.isEmpty()) return false;
            return isAllowedHttpHost(host);
        } catch (Throwable ignored) {
            return false;
        }
    }

    static boolean isAllowedHttpHost(String host) {
        String h = host.trim().toLowerCase(Locale.ROOT);
        if (h.startsWith("[") && h.endsWith("]") && h.length() > 2) {
            h = h.substring(1, h.length() - 1);
        }
        int zone = h.indexOf('%');
        if (zone >= 0) h = h.substring(0, zone);
        if ("cauc.edu.cn".equals(h) || h.endsWith(".cauc.edu.cn")) return true;
        if ("localhost".equals(h) || "127.0.0.1".equals(h) || "::1".equals(h)) return true;
        if (PROBE_HOSTS.contains(h)) return true;
        if ("2001:da8:a012:ff09::3".equals(h)
                || "2001:0da8:a012:ff09:0000:0000:0000:0003".equals(h)
                || h.startsWith("fe80:")) {
            return true;
        }
        return isPrivateIpv4(h);
    }

    private static boolean isPrivateIpv4(String host) {
        String[] parts = host.split("\\.");
        if (parts.length != 4) return false;
        int[] nums = new int[4];
        try {
            for (int i = 0; i < 4; i++) {
                if (parts[i].isEmpty()) return false;
                int v = Integer.parseInt(parts[i]);
                if (v < 0 || v > 255) return false;
                nums[i] = v;
            }
        } catch (NumberFormatException e) {
            return false;
        }
        if (nums[0] == 10 || nums[0] == 127) return true;
        if (nums[0] == 192 && nums[1] == 168) return true;
        return nums[0] == 172 && nums[1] >= 16 && nums[1] <= 31;
    }
}
