const browser = "Google Chrome";

switch (browser) {
    // Blink-based browsers
    case "Google Chrome":
    case "Microsoft Edge":
    case "Brave":
    case "Opera":
    case "Vivaldi":
    case "Samsung Internet":
    case "Arc":
    case "Yandex":
        console.log("Rendering Engine: Blink");
        console.log("JavaScript Engine: V8");
        break;

    // WebKit-based browsers
    case "Safari":
    case "GNOME Web (Epiphany)":
        console.log("Rendering Engine: WebKit");
        console.log("JavaScript Engine: JavaScriptCore");
        break;

    // Gecko-based browsers
    case "Mozilla Firefox":
    case "Tor Browser":
    case "Waterfox":
    case "LibreWolf":
    case "SeaMonkey":
        console.log("Rendering Engine: Gecko");
        console.log("JavaScript Engine: SpiderMonkey");
        break;

    // Goanna-based browsers
    case "Pale Moon":
    case "Basilisk":
        console.log("Rendering Engine: Goanna");
        console.log("JavaScript Engine: SpiderMonkey-derived");
        break;

    // Trident-based browsers
    case "Internet Explorer":
    case "AOL Explorer":
        console.log("Rendering Engine: Trident");
        console.log("JavaScript Engine: JScript / Chakra (version dependent)");
        break;

    // EdgeHTML-based browsers
    case "Early Microsoft Edge":
        console.log("Rendering Engine: EdgeHTML");
        console.log("JavaScript Engine: Chakra");
        break;

    // Text-based browsers
    case "Lynx":
    case "Links":
    case "ELinks":
    case "w3m":
        console.log("Rendering Engine: Text-based");
        console.log("JavaScript Engine: Not supported");
        break;

    default:
        console.log("Unknown or unsupported browser");
}