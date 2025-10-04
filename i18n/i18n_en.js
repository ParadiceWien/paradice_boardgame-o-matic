// ENGLISH LABELS https://paradice.info

// GLOBAL ATTRIBUTES
const PAGE_TITLE = "BoardGame-O-Matic (beta)"
const MAIN_LOGO_TITLE = "BoardGame-O-Matic Logo" // This is just used for the title attribute of the image, it is not displayed
const MAIN_LOGO_TEXT_HTML = "Paradice<br><span class='stretch-text-en'>Boardgame-O-Matic</span>&nbsp;"
const META_DESCRIPTION = "Answer the short questions and let the matching algorithm suggest your personal game highlights!"
const TEXT_INFO_BOX = "Find all information under <a href='https://boardgame-o-matic.com/#faq' target='_blank'>https://boardgame-o-matic.com/#faq</a>"
const TEXT_INFO_FILTER = "Set filters to get more precise suggestions.";
const TEXT_INFO_PLAYER_COUNT_DESCRIPTION = "All games that cannot be played with any of the selected player numbers are hidden.";
const TEXT_PLAYER_COUNT = "Number of players";

// WELCOME PAGE
const START_PAGE_HEADLINE = "BoardGame-O-Matic"
const START_PAGE_SUBLINE = "Find your matching board games"
const START_PAGE_DESCRIPTION = "Answer the short questions to find out which board games of our collection best match your preferences."


// Buttons
const TEXT_START = "Let's go!";
const TEXT_VOTING_PRO = "Like";
const TEXT_VOTING_NEUTRAL = "Partly";
const TEXT_VOTING_CONTRA = "Dislike";
const TEXT_VOTING_BACK = "<i class='bx bx-skip-previous bx-sm'></i>&nbsp;Back";
const TEXT_VOTING_SKIP =
   "No matter&nbsp;/ Skip <i class='bx bx-skip-next bx-sm'></i>";
const TEXT_VOTING_DOUBLE = "Double-weighted";
const ICON_SKIPPED = "No matter";
const TEXT_SKIPPED = "No matter";
const ICON_NO_DATA = "No data";
const TEXT_NO_DATA = "No data";

/*
    #############################
    ### QUESTIONNAIRE SECTION ###
    #############################
*/
// #1
const BUTTON_LABELS_QUESTION_No1 = [
    "Super easy",
    "Beginner-friendly",
    "Moderate",
    "Advanced",
    "For experts"
];
// #2
const BUTTON_LABELS_QUESTION_No2 = [
   "Up to 45&nbsp;min",
   "45&nbsp;&ndash;&nbsp;90&nbsp;min",
   "90&nbsp;&ndash;&nbsp;120&nbsp;min",
   "120&nbsp;&ndash;&nbsp;180&nbsp;min",
   "More than 180&nbsp;min",
];
const BUTTON_ALT_TEXTS_QUESTION_No2 = [
  "Up to 45 min",
  "45 - 90 min",
  "90 - 120 min",
  "120 - 180 min",
  "More than 180 min",
];
// #3
const BUTTON_LABELS_QUESTION_No3 = [
   "Cooperative<br><small>(All together against the game)</small>",
   "Team-based / Semi-cooperative<br><small>(In teams against each other or 1 vs all)</small>",
   "Competitive<br><small>(All against all)</small>",
];
const BUTTON_ALT_TEXTS_QUESTION_No3 = ["Cooperative", "Team-based", "Competitive"];
// #4
const BUTTON_LABELS_QUESTION_No4 = [
   "Low conflict level",
   "Moderate conflict level",
   "High conflict level"
];
const DISCLAIMER_QUESTION_No4 = "You just indicated that you prefer cooperative games. Nevertheless, please answer (or skip) this question with regards to competitive and team-based games.";
// #5
const BUTTON_LABELS_QUESTION_No5 = [
   "No text",
   "Little text",
   "Some text",
   "Lots of text",
   "Massive text"
];
// #6
const BUTTON_LABELS_QUESTION_No6 = [
    "≤ 2 years old",
    "3 - 5 years old",
    "5 - 10 years old",
    "10 - 20 years old",
    "> 20 years old"
];
const BUTTON_ALT_TEXTS_QUESTION_No6 = [
    "Less than 3 years old",
    "3 - 5 years old",
    "5 - 10 years old",
    "10 - 20 years old",
    "More than 20 years old"
];


// not nice, but the labels/translations shouldn't have any dependencies to other files
const privacyExternalPageLink = "https://www.paradice.wien/datenschutz";

// Statistic
const TEXT_ALLOW_STATISTIC_TITLE = "Before you see your results...";
const TEXT_ALLOW_STATISTIC_TEXT = `Do you authorise us to transfer your <strong>anonymised</strong> answers for statistical purposes in accordance with our <a ${
   privacyExternalPageLink
      ? `href="${privacyExternalPageLink}" target="_blank"`
      : `href="#" onclick="fnShowPrivacy()"`
}>privacy policy</a>? By doing so, you will help us to improve the Boardgame-O-Matic in the future.`;
const TEXT_ALLOW_STATISTIC_YES = "Yeah, sure!";
const TEXT_ALLOW_STATISTIC_NO = "No, thanks.";

// Footer
const TEXT_ABOUT_THIS_TOOL = "About the BoardGame-O-Matic";
const TEXT_IMPRINT = "Imprint";
const TEXT_PRIVACY = "Privacy Policy";
const TEXT_RESTART = "<i class='bx bx-revision'></i> Restart";

const TITLE_MATOMO_MODAL = "";
const TEXT_MATOMO_MODAL = `Do you authorise us to collect data about your visit for statistical purposes in order to further develop the Boardgame-O-Matic? You can find more details, such as the option to revoke your consent at any time, in the <a ${
   privacyExternalPageLink
      ? `href="${privacyExternalPageLink}" target="_blank"`
      : `href="#" onclick="fnShowPrivacy()"`
}>privacy policy</a>.`;

// Results
const TEXT_RESULTS_HEADING = "Your Top Matches";
const TEXT_RESULTS_SUBHEADING =
   "With these board games you have the highest match";
const TEXT_LINK_TO_EXTERNAL_PAGE =
   "<i class='bx bx-link-external' ></i> View at BoardGameGeek";
const TEXT_FINETUNING_HEADING = "Finetuning";
const TEXT_FINETUNING_SUBHEADING =
   "<ul style='text-align: left; font-size: 80%;'><li>Change your answers and weightings</li><li>Check out the values of your matching board games for each question</li></ul>";
const TEXT_SHOW_GAME_DESCRIPTION = `<i class='bx bx-plus bx-sm' ></i> Show details`;
const TEXT_HIDE_GAME_DESCRIPTION = `<i class='bx bx-minus bx-sm' ></i> Hide details`;
const TEXT_SHOW_GAME_ANSWERS = `<i class='bx bx-plus bx-sm' ></i> Show answers to questions`;
const TEXT_HIDE_GAME_ANSWERS = `<i class='bx bx-minus bx-sm' ></i> Hide answers`;
const TEXT_SHOW_THESIS_ANSWERS =
   "<i class='bx bx-plus bx-sm' ></i> Show values of board games";
const TEXT_HIDE_THESIS_ANSWERS =
   "<i class='bx bx-minus bx-sm' ></i> Hide values of board games";

const TEXT_SHARE_AND_SAVE_HEADING = "Share or Save your Results";
const TEXT_SHARE_AND_SAVE_SUBHEADING =
   "Generate a personal link to share your results with others or to save it for yourself";

const TEXT_INFO_HEADING =
   "About the <span style='white-space: nowrap;''>Boardgame-O-Matic</span>";
const TEXT_INFO_SUBHEADING = "";
// The following words may be used as ALT-Text or headers on the results-page
const TEXT_QUESTION = "Question";
const TEXT_POSITION_GAME = "Position of the game";
const TEXT_ANSWER_GAME = "Answer of the game";
const TEXT_ANSWER_USER = "Your answer";
const TEXT_IMAGE = "Image";
const TEXT_GAME = "Board game";
const TEXT_ANSWER_NORMAL = "Question is single-weighted";
const TEXT_ANSWER_DOUBLE = "Question is double-weighted";

const TEXT_VOTING_DOUBLE_MODAL_HEADING = "Double-weighting questions";
const TEXT_VOTING_DOUBLE_MODAL_BODY =
   "<p>Use this option if the issue of the question is particularly important for you. Activate the checkbox and then select your answer.</p>";

const HEADING_MODAL_RESULT_DETAILS_FINETUNING = "Board game details";
const TEXT_BTN_CLOSE_MODAL_RESULT_DETAILS_FINETUNING = "Close";

const TEXT_BTN_PERMALINK_SHARE =
   "<i class='bx bx-sm bx-share-alt' ></i> Share results";
const TEXT_BTN_PERMALINK_SAVE =
   "<i class='bx bx-sm bx-save' ></i> Save results";
const DESCRIPTION_PERMALINK_SHARE =
   "Your share link has been copied to your clipboard. Send it to whoever you want so that they can see your personal results.";
const DESCRIPTION_PERMALINK_SHARE_ALT =
   "Copy the following link and send it to whoever you want so that they can see your personal results.";
const MESSAGE_SHARE_VIA_WEB_SHARE_API =
   "Look at the suggestions I got from the BoardGame-O-Matic!";
const DESCRIPTION_PERMALINK_SAVE =
   "Your store link has been copied to your clipboard. Save it to a location of your choice &ndash; it leads you back to your personal results page.";
const DESCRIPTION_PERMALINK_SAVE_ALT =
   "Copy the following link and save it to a location of your choice &ndash; it leads you back to your personal results page.";

const TEXT_WELCOME_AFTER_PERMALINK_SHARE = `<p><strong>Hello there!</strong> These are the BoardGame-O-Matic results of whoever sent you this link. To get your own results, just <a onclick="document.querySelector('#restart').click()">restart the BoardGame-O-Matic</a>.</p>`;
const TEXT_WELCOME_AFTER_PERMALINK_SAVE = `<p><strong>Welcome back!</strong> Your BoardGame-O-Matic results have patiently waited here for you. If there should be any changes in your ranking, then that's because our collection changed.</p>
                           <p>If you don't like your results anymore, you can simply <a onclick="document.querySelector('#restart').click()">restart the BoardGame-O-Matic</a>`;

const TEXT_BUTTON_ABOVE_RESULTS_SHORT_CHANGE_ANSWERS =
   "<i class='bx bx-sm bx-slider-alt'></i> Change your answers";
const TEXT_BUTTON_ABOVE_RESULTS_SHORT_FILTER_RESULTS =
   "<i class='bx bx-sm bx-filter-alt'></i> Filter your results";

const REFRESH_BUTTON_TEXT = `See updated results <i class="bx bx-chevron-right bx-sm"></i>`;

const TEXT_BUTTON_CLOSE_FULLSCREEN_EVENT_DETAILS =
   "<i class='bx bx-chevron-left' ></i> Back to list";

const TOOLTIP_FINETUNING = "Finetuning";
const TOOLTIP_RESULTS = "Results";
const TOOLTIP_SHARE = "Share";
const TOOLTIP_SAVE = "Save";
const TOOLTIP_INFO = "About";
const TOOLTIP_FILTER = "Filter";
const PROMPT_CHANGE_FILTERS_IF_NO_RESULTS_MATCH = "Change filters";

const TOOLTIP_FOR_MATCH_TAG_IN_RESULT_DETAILS_SKIPPED = `You answered this question with &quot;${TEXT_SKIPPED}&quot; / you skipped it.`;

const TOOLTIP_FOR_MATCH_TAG_IN_RESULT_DETAILS_NOT_SKIPPED =
   "The match with your answer %%%placeholder%%% is";
const TOOLTIP_FOR_DOUBLE_WEIGHTED_TAG_IN_RESULT_DETAILS =
   "You have given this question double weight.";
const TOOLTIP_FOR_MATCH_TAG_IN_RESULT_DETAILS_100_PERCENT =
   "You answered this question in exactly the same way.";
const PREFIX_EXAMPLES_HELP_MODAL_FILTER_OPTION = "e. g.";

const TEXT_RESULTS_BUTTON_SHOW_MORE = "<strong>+</strong> Show more";
const TEXT_RESULTS_BUTTON_SHOW_LESS = "<strong>-</strong> Show less";
const TEXT_RESULTS_BUTTON_SHOW_ALL = "Show all";
