loadTemplate("org.kde.plasma.desktop.defaultPanel")

var desktopsArray = desktopsForActivity(currentActivity());
for (var j = 0; j < desktopsArray.length; j++) {
    desktopsArray[j].wallpaperPlugin = "org.kde.image";
    desktopsArray[j].currentConfigGroup = Array("Wallpaper", "org.kde.image", "General");
    desktopsArray[j].writeConfig("Image", "file:///usr/share/wallpapers/Twilight/contents/images/twilight.png");
}
