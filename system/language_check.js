/*
    LANGUAGE DEFINITION
    Defines which i18n/i18n_xx.js file is used
    Default: German (de)
    If browser detects English, it will switch to English (en)
*/
let language = "de";
const browserLanguage = userLang = navigator.language || navigator.userLanguage;
if (browserLanguage.split('-')[0].length) {
    if (browserLanguage.indexOf("en") >= 0) {
        language = "en";
    }
}