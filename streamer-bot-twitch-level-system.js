document.addEventListener("DOMContentLoaded", () => {
  try {
    const params = new URLSearchParams(location.search);
    const client = new StreamerbotClient({
      host: params.get("host") || "127.0.0.1",
      port: parseInt(params.get("port") || 8080, 10),
      endpoint: params.get("endpoint") || "/",
      password: params.get("password") || "",
      autoReconnect: true,
      immediate: true,
    });

    let isAnimation = false;

    let twitchImageId = null;
    let twitchUserName = null;
    let twitchLevelUser = null;
    let twitchPrestigeLevel = null;
    let twitchStartLevel = null;
    let twitchProgressLevel = null;
    let twitchMaxLevel = null;

    client.on("Misc.GlobalVariableUpdated", (data) => {
      if (!data || !data.name) return;

      const value = data.newValue || "";

      switch (data.name) {
        case "twitchImageId":
          if (twitchImageId !== value) {
            twitchImageId = value;
            isAnimation = true;
          }
          break;
        case "twitchUserName":
          if (twitchUserName !== value) {
            twitchUserName = value;
            isAnimation = true;
          }
          break;
        case "twitchLevelUser":
          if (twitchLevelUser !== value) {
            twitchLevelUser = value;
            isAnimation = true;
          }
          break;
        case "twitchPrestigeLevel":
          if (twitchPrestigeLevel !== value) {
            twitchPrestigeLevel = value;
            isAnimation = true;
          }
          break;
        case "twitchStartLevel":
          if (twitchStartLevel !== value) {
            twitchStartLevel = value;
            isAnimation = true;
          }
          break;
        case "twitchProgressLevel":
          if (twitchProgressLevel !== value) {
            twitchProgressLevel = value;
            isAnimation = true;
          }
          break;
        case "twitchMaxLevel":
          if (twitchMaxLevel !== value) {
            twitchMaxLevel = value;
            isAnimation = true;
          }
          break;

        default:
          break;
      }

      if (
        !isAnimation &&
        twitchImageId &&
        twitchUserName &&
        twitchLevelUser &&
        twitchPrestigeLevel &&
        twitchStartLevel &&
        twitchProgressLevel &&
        twitchMaxLevel
      ) {
        twitchLevelAnimationToken();
        isAnimation = true;
      }

      isAnimation = false;
    });

    const html = document.documentElement;
    const body = document.body;

    const fontFamilyVar = "--font-family-var";
    const robotoBold = getComputedStyle(html)
      .getPropertyValue(fontFamilyVar)
      .trim();

    const copy = "copy";
    const dragstart = "dragstart";
    const keydown = "keydown";
    const select = "select";

    const none = "none";
    const def = "default";

    const hidden = "hidden";
    const visible = "visible";
    const zero = 0;
    const one = 1;

    (function bodyToken() {
      const eventArray = [copy, dragstart, keydown, select];

      eventArray.forEach((event) => {
        if (!event) return;

        body.addEventListener(event, (e) => e.preventDefault());
      });

      if (robotoBold) {
        Object.assign(body.style, {
          fontFamily: robotoBold,
          webkitUserSelect: none,
          userSelect: none,
          cursor: def,
          pointerEvents: none,
        });
      }
    })();

    function innerStyleCss() {
      const styleCss = `
        .twitch-profile-img[alt="${twitchUserName}"] {
          background: rgba(0, 0, 0, 0);
          display: flex;
          align-items: center;
          align-content: center;
          justify-items: center;
          justify-content: center;
          border: none;
          text-align: center;
          font-size: 20px;
          color: rgba(0, 0, 0, 0);
          text-decoration: none;
        }
      `;

      return styleCss;
    }

    function styleCss() {
      const style = document.querySelector("style");
      if (!style) {
        console.warn("Es fehlt im HTML Dokument der Style-Tag.");
        return;
      }

      if (style) style.innerHTML = innerStyleCss();

      return style;
    }
    styleCss();

    const get = (id) =>
      document.getElementById(id) || document.querySelector("#" + id);

    const alertLevelSystemDiv = get("alertLevelSystemContainerId");
    const alertLevelSystemAudio = get("alertLevelSystemId");
    if (alertLevelSystemAudio) {
      alertLevelSystemAudio.src = "Alert Musik Ordner/Twitch Alert Sound.mp3";
      alertLevelSystemAudio.preload = "auto";
      alertLevelSystemAudio.volume = 1;
      alertLevelSystemAudio.setAttribute("crossorigin", "anonymous");
    }

    const mainDiv = get("mainContainerId");
    const subDiv = get("subContainerId");

    const backgroundColorDiv = get("backgroundColorContainerId");
    const backgroundCoverDiv = get("backgroundCoverContainerId");
    backgroundCoverDiv.style.backgroundImage = "url('')";

    const twitchBackgroundColorDiv = get("twitchBackgroundColorContainerId");
    const twitchProfileImg = get("twitchProfileImgId");
    twitchProfileImg.src = "";
    twitchProfileImg.alt = "";

    const twitchProfileNameDiv = get("twitchProfileNameContainerId");
    const twitchProfileNameHOne = get("twitchProfileNameId");
    twitchProfileNameHOne.innerText = "";

    const twitchLevelStatusDiv = get("twitchLevelStatusContainerId");
    const twitchLevelStatusHTwo = get("twitchLevelStatusId");
    twitchLevelStatusHTwo.innerText = "";

    const twitchLevelStatusTxtDiv = get("twitchLevelStatusTxtContainerId");
    const twitchLevelStatusTxtHThree = get("twitchLevelStatusTxtId");
    twitchLevelStatusTxtHThree.innerText = "";

    const twitchPrestigeTxtDiv = get("twitchPrestigeTxtContainerId");
    const twitchPrestigeTxtHFour = get("twitchPrestigeTxtId");
    twitchPrestigeTxtHFour.innerText = "";

    const twitchLevelMainProgressDiv = get(
      "twitchLevelMainProgressContainerId",
    );
    const twitchLevelStartDiv = get("twitchLevelStartContainerId");
    const twitchLevelStartHFive = get("twitchLevelStartId");
    twitchLevelStartHFive.innerText = "";
    const twitchLevelProgressDiv = get("twitchLevelProgressContainerId");
    const twitchLevelProgress = get("twitchLevelProgressId");
    twitchLevelProgress.value = 0;
    twitchLevelProgress.max = 100;
    const twitchLevelMaxDiv = get("twitchLevelMaxContainerId");
    const twitchLevelMaxHFive = get("twitchLevelMaxId");
    twitchLevelMaxHFive.innerText = "";

    function loadedTwitchAll() {
      const aspectRadioTwitchUrl = 300;
      const twitchImageUrl = `https://static-cdn.jtvnw.net/jtv_user_pictures/${twitchImageId}-profile_image-${aspectRadioTwitchUrl}x${aspectRadioTwitchUrl}.png`;

      backgroundCoverDiv.style.backgroundImage = `url("${twitchImageUrl}")`;

      twitchProfileImg.src = twitchImageUrl;
      twitchProfileImg.alt = twitchUserName;

      twitchProfileNameHOne.textContent = twitchUserName;
      adjustUsernameFontSize(twitchProfileNameHOne);

      twitchLevelStatusHTwo.textContent = "Level Up:";
      twitchLevelStatusTxtHThree.textContent = twitchLevelUser;
      twitchPrestigeTxtHFour.textContent = twitchPrestigeLevel;
      twitchLevelStartHFive.textContent = "0";
      twitchLevelProgress.value = 0;
      twitchLevelProgress.max = 100;
      twitchLevelMaxHFive.textContent = twitchMaxLevel;
    }

    function adjustUsernameFontSize(element) {
      const maxWidth = 1200;
      const minFontSize = 20;
      const maxFontSize = 45;
      const padding = 10;

      let fontSize = maxFontSize;
      element.style.fontSize = fontSize + "px";
      element.style.whiteSpace = "nowrap";
      element.style.overflow = "hidden";
      element.style.textOverflow = "ellipsis";

      while (element.scrollWidth > maxWidth && fontSize > minFontSize) {
        fontSize -= 2;
        element.style.fontSize = fontSize + "px";
      }
    }

    function hiddenElements() {
      const elementArray = [
        backgroundColorDiv,
        backgroundCoverDiv,
        twitchBackgroundColorDiv,
        twitchProfileImg,
        twitchProfileNameHOne,
        twitchLevelStatusHTwo,
        twitchLevelStatusTxtHThree,
        twitchPrestigeTxtHFour,
        twitchLevelStartHFive,
        twitchLevelProgress,
        twitchLevelMaxHFive,
      ].filter(Boolean);

      elementArray.forEach((element) => {
        if (!element) return;

        element.style.visibility = hidden;
        element.style.opacity = zero;
      });
    }
    hiddenElements();

    function allProperty() {
      loadedTwitchAll();
      hiddenElements();
    }

    const wait = (ms) => new Promise((r) => setTimeout(r, ms));

    async function animateProgressBar(element, targetValue, duration) {
      const startValue = element.value;
      const startTime = Date.now();
      const endTime = startTime + duration;

      return new Promise((resolve) => {
        const animate = () => {
          const currentTime = Date.now();
          const progress = Math.min((currentTime - startTime) / duration, 1);
          element.value = startValue + (targetValue - startValue) * progress;

          if (progress < 1) {
            requestAnimationFrame(animate);
          } else {
            element.value = targetValue;
            resolve();
          }
        };

        animate();
      });
    }

    async function animateCounter(element, targetValue, duration) {
      const startValue = 0;
      const startTime = Date.now();

      return new Promise((resolve) => {
        const animate = () => {
          const currentTime = Date.now();
          const progress = Math.min((currentTime - startTime) / duration, 1);
          const currentValue = Math.floor(
            startValue + (targetValue - startValue) * progress,
          );
          element.textContent = currentValue;

          if (progress < 1) {
            requestAnimationFrame(animate);
          } else {
            element.textContent = targetValue;
            resolve();
          }
        };

        animate();
      });
    }

    async function twitchLevelAnimationToken() {
      const elementArray = [
        backgroundColorDiv,
        backgroundCoverDiv,
        twitchBackgroundColorDiv,
        twitchProfileImg,
        twitchProfileNameHOne,
        twitchLevelStatusHTwo,
        twitchLevelStatusTxtHThree,
        twitchPrestigeTxtHFour,
        twitchLevelStartHFive,
        twitchLevelProgress,
        twitchLevelMaxHFive,
      ];

      const classFadeIn = "fade-in";
      const classFadeOut = "fade-out";
      const classScaleRotatedIn = "scale-rotated-in";
      const classScaleRotatedOut = "scale-rotated-out";

      const transitionProperty =
        "visibility 1.5s cubic-bezier(0.445, 0.05, 0.55, 0.95), opacity 1.5s cubic-bezier(0.445, 0.05, 0.55, 0.95)";

      const loading = 300;
      const onOff = 1500;
      const duration = 10000;
      const clearTime = 500;

      allProperty();
      await wait(loading);

      if (alertLevelSystemAudio) {
        try {
          alertLevelSystemAudio.currentTime = 0;
          alertLevelSystemAudio.volume = 1;
          const playPromise = alertLevelSystemAudio.play();
          if (playPromise !== undefined) {
            playPromise
              .then(() => {
                console.log("Alert-Audio wird abgespielt");
              })
              .catch((error) => {
                console.warn("Alert-Audio Wiedergabe fehlgeschlagen:", error);
              });
          }
        } catch (error) {
          console.warn("Alert-Audio Error:", error);
        }
      }

      backgroundColorDiv.style.visibility = visible;
      backgroundColorDiv.style.opacity = one;
      backgroundColorDiv.style.transition = transitionProperty;
      backgroundColorDiv.classList.remove(classFadeOut);
      backgroundColorDiv.classList.add(classFadeIn);
      await wait(onOff);

      backgroundCoverDiv.style.visibility = visible;
      backgroundCoverDiv.style.opacity = one;
      backgroundCoverDiv.style.transition = transitionProperty;
      backgroundCoverDiv.classList.remove(classFadeOut);
      backgroundCoverDiv.classList.add(classFadeIn);
      await wait(onOff);

      twitchBackgroundColorDiv.style.visibility = visible;
      twitchBackgroundColorDiv.style.opacity = one;
      twitchBackgroundColorDiv.style.transition = transitionProperty;
      twitchBackgroundColorDiv.classList.remove(classFadeOut);
      twitchBackgroundColorDiv.classList.add(classFadeIn);
      await wait(onOff);

      twitchProfileImg.style.visibility = visible;
      twitchProfileImg.style.opacity = one;
      twitchProfileImg.style.transition = transitionProperty;
      twitchProfileImg.classList.remove(classScaleRotatedOut);
      twitchProfileImg.classList.add(classScaleRotatedIn);
      await wait(onOff);

      twitchProfileNameHOne.style.visibility = visible;
      twitchProfileNameHOne.style.opacity = one;
      twitchProfileNameHOne.style.transition = transitionProperty;
      twitchProfileNameHOne.classList.remove(classFadeOut);
      twitchProfileNameHOne.classList.add(classFadeIn);
      await wait(onOff);

      twitchLevelStatusHTwo.style.visibility = visible;
      twitchLevelStatusHTwo.style.opacity = one;
      twitchLevelStatusHTwo.style.transition = transitionProperty;
      twitchLevelStatusHTwo.classList.remove(classFadeOut);
      twitchLevelStatusHTwo.classList.add(classFadeIn);
      await wait(onOff);

      twitchLevelStatusTxtHThree.style.visibility = visible;
      twitchLevelStatusTxtHThree.style.opacity = one;
      twitchLevelStatusTxtHThree.style.transition = transitionProperty;
      twitchLevelStatusTxtHThree.classList.remove(classFadeOut);
      twitchLevelStatusTxtHThree.classList.add(classFadeIn);
      await wait(onOff);

      twitchPrestigeTxtHFour.style.visibility = visible;
      twitchPrestigeTxtHFour.style.opacity = one;
      twitchPrestigeTxtHFour.style.transition = transitionProperty;
      twitchPrestigeTxtHFour.classList.remove(classFadeOut);
      twitchPrestigeTxtHFour.classList.add(classFadeIn);
      await wait(onOff);

      twitchLevelStartHFive.style.visibility = visible;
      twitchLevelStartHFive.style.opacity = one;
      twitchLevelStartHFive.style.transition = transitionProperty;
      twitchLevelStartHFive.classList.remove(classFadeOut);
      twitchLevelStartHFive.classList.add(classFadeIn);
      await animateCounter(
        twitchLevelStartHFive,
        parseInt(twitchStartLevel),
        1500,
      );
      await wait(onOff);

      twitchLevelProgress.style.visibility = visible;
      twitchLevelProgress.style.opacity = one;
      twitchLevelProgress.style.transition = transitionProperty;
      twitchLevelProgress.classList.remove(classFadeOut);
      twitchLevelProgress.classList.add(classFadeIn);
      await animateProgressBar(
        twitchLevelProgress,
        parseInt(twitchProgressLevel),
        1500,
      );
      await wait(onOff);

      twitchLevelMaxHFive.style.visibility = visible;
      twitchLevelMaxHFive.style.opacity = one;
      twitchLevelMaxHFive.style.transition = transitionProperty;
      twitchLevelMaxHFive.classList.remove(classFadeOut);
      twitchLevelMaxHFive.classList.add(classFadeIn);
      await wait(onOff);

      await wait(duration);

      twitchLevelMaxHFive.style.visibility = hidden;
      twitchLevelMaxHFive.style.opacity = zero;
      twitchLevelMaxHFive.style.transition = transitionProperty;
      twitchLevelMaxHFive.classList.remove(classFadeIn);
      twitchLevelMaxHFive.classList.add(classFadeOut);
      await wait(onOff);

      twitchLevelProgress.style.visibility = hidden;
      twitchLevelProgress.style.opacity = zero;
      twitchLevelProgress.style.transition = transitionProperty;
      twitchLevelProgress.classList.remove(classFadeIn);
      twitchLevelProgress.classList.add(classFadeOut);
      await wait(onOff);

      twitchLevelStartHFive.style.visibility = hidden;
      twitchLevelStartHFive.style.opacity = zero;
      twitchLevelStartHFive.style.transition = transitionProperty;
      twitchLevelStartHFive.classList.remove(classFadeIn);
      twitchLevelStartHFive.classList.add(classFadeOut);
      await wait(onOff);

      twitchPrestigeTxtHFour.style.visibility = hidden;
      twitchPrestigeTxtHFour.style.opacity = zero;
      twitchPrestigeTxtHFour.style.transition = transitionProperty;
      twitchPrestigeTxtHFour.classList.remove(classFadeIn);
      twitchPrestigeTxtHFour.classList.add(classFadeOut);
      await wait(onOff);

      twitchLevelStatusTxtHThree.style.visibility = hidden;
      twitchLevelStatusTxtHThree.style.opacity = zero;
      twitchLevelStatusTxtHThree.style.transition = transitionProperty;
      twitchLevelStatusTxtHThree.classList.remove(classFadeIn);
      twitchLevelStatusTxtHThree.classList.add(classFadeOut);
      await wait(onOff);

      twitchLevelStatusHTwo.style.visibility = hidden;
      twitchLevelStatusHTwo.style.opacity = zero;
      twitchLevelStatusHTwo.style.transition = transitionProperty;
      twitchLevelStatusHTwo.classList.remove(classFadeIn);
      twitchLevelStatusHTwo.classList.add(classFadeOut);
      await wait(onOff);

      twitchProfileNameHOne.style.visibility = hidden;
      twitchProfileNameHOne.style.opacity = zero;
      twitchProfileNameHOne.style.transition = transitionProperty;
      twitchProfileNameHOne.classList.remove(classFadeIn);
      twitchProfileNameHOne.classList.add(classFadeOut);
      await wait(onOff);

      twitchProfileImg.style.visibility = hidden;
      twitchProfileImg.style.opacity = zero;
      twitchProfileImg.style.transition = transitionProperty;
      twitchProfileImg.classList.remove(classScaleRotatedIn);
      twitchProfileImg.classList.add(classScaleRotatedOut);
      await wait(onOff);

      twitchBackgroundColorDiv.style.visibility = hidden;
      twitchBackgroundColorDiv.style.opacity = zero;
      twitchBackgroundColorDiv.style.transition = transitionProperty;
      twitchBackgroundColorDiv.classList.remove(classFadeIn);
      twitchBackgroundColorDiv.classList.add(classFadeOut);
      await wait(onOff);

      backgroundCoverDiv.style.visibility = hidden;
      backgroundCoverDiv.style.opacity = zero;
      backgroundCoverDiv.style.transition = transitionProperty;
      backgroundCoverDiv.classList.remove(classFadeIn);
      backgroundCoverDiv.classList.add(classFadeOut);
      await wait(onOff);

      backgroundColorDiv.style.visibility = hidden;
      backgroundColorDiv.style.opacity = zero;
      backgroundColorDiv.style.transition = transitionProperty;
      backgroundColorDiv.classList.remove(classFadeIn);
      backgroundColorDiv.classList.add(classFadeOut);
      await wait(onOff);

      hiddenElements();

      setTimeout(() => {
        elementArray.forEach((element) => {
          element.style.removeProperty("transition");

          element.classList.remove(
            classFadeIn,
            classFadeOut,
            classScaleRotatedIn,
            classScaleRotatedOut,
          );

          backgroundCoverDiv.style.backgroundImage = "url('')";

          twitchProfileImg.src = "";
          twitchProfileImg.alt = "";

          twitchProfileNameHOne.textContent = "";
          twitchLevelStatusHTwo.textContent = "";
          twitchLevelStatusTxtHThree.textContent = "";
          twitchPrestigeTxtHFour.textContent = "";
          twitchLevelStartHFive.textContent = "";
          twitchLevelProgress.value = 0;
          twitchLevelMaxHFive.textContent = "";
        });

        isAnimation = false;
      }, clearTime);
    }

    (function elementToken() {
      const elementArray = [
        alertLevelSystemDiv,
        alertLevelSystemAudio,
        mainDiv,
        subDiv,
        backgroundColorDiv,
        backgroundCoverDiv,
        twitchBackgroundColorDiv,
        twitchProfileImg,
        twitchProfileNameDiv,
        twitchProfileNameHOne,
        twitchLevelStatusTxtDiv,
        twitchLevelStatusTxtHThree,
        twitchLevelStatusDiv,
        twitchLevelStatusHTwo,
        twitchPrestigeTxtDiv,
        twitchPrestigeTxtHFour,
        twitchLevelMainProgressDiv,
        twitchLevelStartDiv,
        twitchLevelStartHFive,
        twitchLevelProgressDiv,
        twitchLevelProgress,
        twitchLevelMaxDiv,
        twitchLevelMaxHFive,
      ];

      const eventArray = [copy, dragstart, keydown, select];

      elementArray.forEach((element) => {
        if (!element) return;

        eventArray.forEach((event) => {
          if (!event) return;

          element.addEventListener(event, (e) => e.preventDefault());
        });

        if (robotoBold) {
          Object.assign(element.style, {
            fontFamily: robotoBold,
            webkitUserSelect: none,
            userSelect: none,
            cursor: def,
            pointerEvents: none,
          });
        }
      });
    })();
  } catch (error) {
    console.error("Haupt-Fehler:", error);
  }
});
