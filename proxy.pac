function FindProxyForURL(url, host) {

    // Normalize hostname
    host = host.toLowerCase();

    // ---- Allow internal resources directly ----
    if (isPlainHostName(host) ||
        dnsDomainIs(host, ".local") ||
        dnsDomainIs(host, ".internal") ||
        dnsDomainIs(host, ".corp")) {
        return "DIRECT";
    }

    // ---- Gambling sites ----
    if (dnsDomainIs(host, "bet365.com") ||
        dnsDomainIs(host, ".bet365.com") ||
        dnsDomainIs(host, "paddypower.com") ||
        dnsDomainIs(host, ".paddypower.com") ||
        dnsDomainIs(host, "ladbrokes.com") ||
        dnsDomainIs(host, ".ladbrokes.com") ||
        dnsDomainIs(host, "williamhill.com") ||
        dnsDomainIs(host, ".williamhill.com") ||
        dnsDomainIs(host, "betfair.com") ||
        dnsDomainIs(host, ".betfair.com")) {
        return "PROXY 127.0.0.1:9";
    }

    // ---- Adult sites ----
    if (dnsDomainIs(host, "pornhub.com") ||
        dnsDomainIs(host, ".pornhub.com") ||
        dnsDomainIs(host, "xvideos.com") ||
        dnsDomainIs(host, ".xvideos.com") ||
        dnsDomainIs(host, "xnxx.com") ||
        dnsDomainIs(host, ".xnxx.com") ||
        dnsDomainIs(host, "redtube.com") ||
        dnsDomainIs(host, ".redtube.com")) {
        return "PROXY 127.0.0.1:9";
    }

    // ---- Social media ----
    if (dnsDomainIs(host, "facebook.com") ||
        dnsDomainIs(host, ".facebook.com") ||
        dnsDomainIs(host, "instagram.com") ||
        dnsDomainIs(host, ".instagram.com") ||
        dnsDomainIs(host, "tiktok.com") ||
        dnsDomainIs(host, ".tiktok.com") ||
        dnsDomainIs(host, "snapchat.com") ||
        dnsDomainIs(host, ".snapchat.com")) {
        return "PROXY 127.0.0.1:9";
    }

    // ---- Default: send through company proxy ----
    return "PROXY proxy.company.local:8080";
}