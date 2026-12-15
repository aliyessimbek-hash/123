import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";
// KazMap Tarih: Montserrat variable (OFL), full Kazakh Cyrillic.
loadFont({ family: "MontX", url: staticFile("fonts/Montserrat.ttf"), weight: "100 900" });
loadFont({ family: "MontX", url: staticFile("fonts/Montserrat-Italic.ttf"), weight: "100 900", style: "italic" });
