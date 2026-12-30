import type { BlogPostContent } from "../types";

// Blog 65: visible content, converted from the handoff page 65-ai-in-video-conferencing-2027.html. The SEO is in ../seo/ai-in-video-conferencing-2027.seo.ts
export const aiInVideoConferencing2027: BlogPostContent = {
  "slug": "ai-in-video-conferencing-2027",
  "category": "Audio Visual",
  "title": [
    "AI in Video Conferencing in 2027:",
    "Which Features Help in Meeting Rooms"
  ],
  "hero": {
    "src": "/assets/images/blog/ai-in-video-conferencing-2027/hero.jpg",
    "alt": "Team in a meeting room on a video call with AI notes on the display",
    "width": 1856,
    "height": 654,
    "position": "50% 50%"
  },
  "card": {
    "src": "/assets/images/blog/ai-in-video-conferencing-2027/card.jpg",
    "width": 1016,
    "height": 636
  },
  "listing": {
    "src": "/assets/images/blog/ai-in-video-conferencing-2027/listing.jpg",
    "width": 493,
    "height": 326,
    "alt": "Team in a meeting room on a video call with AI meeting notes on the wall display"
  },
  "dek": "Intelligent cameras, speaker recognition, AI notes and live translation: which features fix real meeting problems, the room setup each one needs and what to check before you switch them on.",
  "date": "2026-12-11",
  "readTime": "5 min",
  "author": "GS IT",
  "answer": {
    "heading": "The Short Answer",
    "html": "<p>In 2027, AI in meeting rooms is most useful in three areas. Intelligent cameras show remote participants who is speaking, while speaker recognition and AI notes record who said what and the actions agreed. Each feature depends on supported room hardware, the right platform licenses and a clear policy for voice and face data. Pilot one room and test each feature against a real problem before rolling out.</p>"
  },
  "leadNote": "<b>Updated for 2027.</b> Reviewed December 2026. We update this guide every year as Microsoft Teams and Zoom release new room features.",
  "takeaways": {
    "heading": "Key Takeaways",
    "items": [
      "Choose AI features that solve a specific meeting problem.",
      "Framing and speaker recognition work best with certified cameras and microphones.",
      "AI notes need the right Teams or Zoom licenses and a data retention decision.",
      "Voice and face profiles are biometric data, so enrollment must be voluntary and documented.",
      "Avoid features with weak evidence, such as emotion detection."
    ]
  },
  "body": "<h2 class=\"big\" id=\"where-ai-makes-a-real-difference\">Where AI Makes a Real Difference</h2>\n<p>Many meeting room complaints come down to the same few problems. Remote participants cannot see who is talking, cannot tell who said what and nobody records the decisions. Current AI features are designed to address each of these gaps.</p>\n<div aria-label=\"Table\" class=\"tbl\" role=\"region\" tabindex=\"0\"><table class=\"c3\">\n<tr><th scope=\"col\">Feature</th><th scope=\"col\">Problem it fixes</th><th scope=\"col\">What it needs</th></tr>\n<tr><td><strong>Intelligent framing</strong></td><td>Remote participants see a wide shot of the table and cannot read faces</td><td>An AI-capable camera certified for your platform. Microsoft also offers a cloud version for Teams Rooms on Windows without a smart camera.</td></tr>\n<tr><td><strong>Speaker recognition</strong></td><td>The transcript credits everything to \"Conference Room 3\"</td><td>Supported room system, people who have enrolled a voice profile and admin policies switched on</td></tr>\n<tr><td><strong>People recognition and labels</strong></td><td>Remote participants do not know who is in the room</td><td>Supported camera and voluntary face enrollment</td></tr>\n<tr><td><strong>AI notes and recaps</strong></td><td>Decisions and actions are lost after the meeting</td><td>The right platform licenses, transcription enabled and a retention policy</td></tr>\n<tr><td><strong>Live translation</strong></td><td>Mixed-language meetings slow down or exclude people</td><td>Platform support for your languages, tested in your rooms</td></tr>\n<tr><td><strong>Noise suppression</strong></td><td>Typing, air conditioning and street noise reach the far end</td><td>Usually built into the platform and room devices</td></tr>\n</table></div>\n<h2 id=\"microsoft-teams-rooms\">Microsoft Teams Rooms</h2>\n<ul class=\"pt\">\n<li><strong>IntelliFrame:</strong> gives remote participants individual views of people in the room. Certified intelligent cameras process video on the device. Microsoft has been improving active speaker framing and participant labels on these cameras.</li>\n<li><strong>Speaker recognition:</strong> builds a voice profile for each enrolled user, so AI notes credit each person by name in the transcript. Microsoft has extended it from intelligent speakers to all Teams Rooms devices, on Windows and Android, though certified intelligent speakers still give the best accuracy. Supported languages include Arabic (UAE) and Arabic (Saudi Arabia).</li>\n<li><strong>Copilot and intelligent recap:</strong> summaries, action items and follow-up questions based on the meeting transcript. Users need a Teams Premium or Microsoft 365 Copilot license for intelligent recap.</li>\n<li><strong>Room licensing:</strong> in a Teams Rooms system, people recognition, including voice and face recognition, needs a Teams Rooms Pro license on the room. Plan this before buying hardware.</li>\n<li><strong>Limits:</strong> in bring-your-own-device rooms, speaker recognition needs a room host with a Teams Premium or Microsoft 365 Copilot license and an admin policy that allows it. Microsoft's guidance on these rooms is not fully consistent, so test yours first. Face recognition works only on Teams Rooms on Windows.</li>\n</ul>\n<h2 id=\"zoom-rooms\">Zoom Rooms</h2>\n<ul class=\"pt\">\n<li><strong>AI notes and summaries:</strong> Zoom has built its AI Companion features into Zoom Workplace, and launched ZoomMate for agent-style follow-up work.</li>\n<li><strong>Room features:</strong> Zoom has added room personalization, which prepares the room for the scheduled meeting, plus voice commands and a voice translator in Zoom Rooms.</li>\n<li><strong>Licensing:</strong> Zoom includes its core AI features, such as meeting summaries and transcription, with eligible paid Zoom Workplace plans. ZoomMate, its agent product, is a paid add-on.</li>\n</ul>\n<h2 id=\"what-to-leave-out\">What to Leave Out</h2>\n<p>Some features promoted in recent years offer little business value or carry risk:</p>\n<ul class=\"pt\">\n<li><strong>Emotion or sentiment detection on faces and voices.</strong> Its accuracy is widely questioned, and it raises privacy and employee relations concerns. We do not recommend it for meeting rooms.</li>\n<li><strong>AI features on uncertified hardware.</strong> Results vary widely, so use devices certified for your platform.</li>\n<li><strong>Recording everything by default.</strong> Decide which meetings should produce transcripts and recaps, and turn it on only for those.</li>\n</ul>\n<h2 id=\"voice-face-and-transcript-data\">Voice, Face &amp; Transcript Data</h2>\n<p>Voice profiles and face profiles are biometric data. UAE federal data protection law treats biometric data as sensitive personal data, and DIFC and ADGM have their own rules. Before switching these features on:</p>\n<ul class=\"pt\">\n<li>Make enrollment voluntary, and tell people what is collected and how it is used.</li>\n<li>Set how long transcripts, recordings and recaps are kept.</li>\n<li>Decide who can access AI notes, especially for board and HR meetings.</li>\n<li>Check where the platform processes and stores the data.</li>\n<li>Show people in the room how to turn recognition off during a meeting.</li>\n</ul>\n<p>Your legal advisor can confirm the rules that apply to your sector and free zone.</p>\n<h2 id=\"is-your-room-ready\">Is Your Room Ready?</h2>\n<ul class=\"pt\">\n<li>Camera and microphones certified for your platform, with AI features supported.</li>\n<li>Room acoustics good enough for accurate transcription. Echo reduces transcript accuracy as well as clarity for listeners; see our guide to <a href=\"/blogs/balancing-av-budget-prioritizing-audio\">meeting room audio</a>.</li>\n<li>Wired network connection and current firmware on all room devices.</li>\n<li>Licenses assigned for the features you plan to use.</li>\n<li>Admin policies configured for transcription, recognition and retention.</li>\n</ul>\n<h2 id=\"a-pilot-test-plan\">A Pilot Test Plan</h2>\n<p>Run a two-week pilot in one busy room and test each feature against the problem it should fix:</p>\n<div aria-label=\"Table\" class=\"tbl\" role=\"region\" tabindex=\"0\"><table class=\"c3\">\n<tr><th scope=\"col\">Feature</th><th scope=\"col\">Test</th><th scope=\"col\">Pass if</th></tr>\n<tr><td>Intelligent framing</td><td>Remote tester joins a six-person meeting</td><td>The tester can see the face of whoever is speaking</td></tr>\n<tr><td>Speaker recognition</td><td>Enrolled users speak in turn, then talk over each other</td><td>The transcript names each speaker correctly in most turns</td></tr>\n<tr><td>AI notes</td><td>Compare the recap with the meeting owner's own notes</td><td>Decisions and actions match, with owners correct</td></tr>\n<tr><td>Translation</td><td>Run part of the meeting in Arabic and English</td><td>Participants can follow without repeats. Check first that live translation supports your languages.</td></tr>\n</table></div>\n<p>If a feature fails because of the room, such as echo or a poor camera position, fix the room before judging the AI. Our <a href=\"/blogs/overcoming-video-conferencing-challenges-with-advanced-tech\">meeting room troubleshooting guide</a> covers the common causes.</p>\n<p>GS IT designs and supports Teams Rooms and Zoom Rooms through our <a href=\"/video-conferencing-solutions\">video conferencing solutions</a> and <a href=\"/meeting-room-solutions\">meeting room solutions</a>, with AVIXA-certified engineers (CTS, ANP).</p>",
  "faq": {
    "tag": "FAQs",
    "heading": "Frequently Asked Questions",
    "id": "faq",
    "items": [
      {
        "question": "Do we need new cameras to use AI framing?",
        "answer": "Not always. Certified intelligent cameras give the best results, but Microsoft also offers a lower-quality cloud version for Teams Rooms on Windows without a smart camera."
      },
      {
        "question": "Is speaker recognition the same as voice recording?",
        "answer": "No. It uses an enrolled voice profile to attribute what each person says in the transcript. It is still biometric data, so enrollment should be voluntary and documented."
      },
      {
        "question": "Do AI meeting notes cost extra?",
        "answer": "In Teams, intelligent recap needs a Teams Premium or <a href=\"/microsoft-copilot\">Microsoft 365 Copilot</a> license for users, and people recognition in a Teams Rooms system needs a Teams Rooms Pro license. Zoom includes core AI features with eligible paid plans and sells ZoomMate as an add-on."
      },
      {
        "question": "Should we turn on AI notes for all meetings?",
        "answer": "No. Decide which meetings should be transcribed and summarized, and set retention and access rules, especially for board and HR meetings."
      }
    ]
  },
  "sources": {
    "heading": "Sources Checked",
    "items": [
      "<a href=\"https://learn.microsoft.com/microsoftteams/rooms/voice-recognition\" rel=\"nofollow noopener\">Microsoft Learn: manage voice recognition for Intelligent Speaker in Teams Rooms</a>",
      "<a href=\"https://support.microsoft.com/en-us/teams/calls-devices/use-microsoft-teams-intelligent-speakers-to-identify-in-room-participants-in-a-meeting-transcription\" rel=\"nofollow noopener\">Microsoft Support: use Teams Rooms to identify in-room participants in a transcription</a>",
      "<a href=\"https://learn.microsoft.com/en-us/MicrosoftTeams/rooms/teams-rooms-people-recognition\" rel=\"nofollow noopener\">Microsoft Learn: enable people recognition on Teams Rooms</a>",
      "<a href=\"https://www.microsoft.com/releasecommunications/api/v2/m365/564969\" rel=\"nofollow noopener\">Microsoft 365 message: enhanced IntelliFrame with AI data channel</a>",
      "<a href=\"https://learn.microsoft.com/en-us/microsoftteams/intelligent-recap-calls-meetings\" rel=\"nofollow noopener\">Microsoft Learn: intelligent recap prerequisites</a>",
      "<a href=\"https://learn.microsoft.com/microsoftteams/rooms/voice-and-face-recognition\" rel=\"nofollow noopener\">Microsoft Learn: voice and face recognition in Teams Rooms</a>",
      "<a href=\"https://www.zoom.com/en/blog/zoom-ai-companion-zoommate/\" rel=\"nofollow noopener\">Zoom: Meet ZoomMate, Zoom's next chapter in AI (June 2026)</a>",
      "<a href=\"https://news.zoom.com/zoom-spaces-turning-physical-offices-into-intelligent-ai-ecosystems/\" rel=\"nofollow noopener\">Zoom: Zoom Spaces innovations at InfoComm 2026</a>"
    ]
  },
  "toc": [
    {
      "id": "where-ai-makes-a-real-difference",
      "label": "Where AI Makes a Real Difference"
    },
    {
      "id": "microsoft-teams-rooms",
      "label": "Microsoft Teams Rooms"
    },
    {
      "id": "zoom-rooms",
      "label": "Zoom Rooms"
    },
    {
      "id": "what-to-leave-out",
      "label": "What to Leave Out"
    },
    {
      "id": "voice-face-and-transcript-data",
      "label": "Voice, Face & Transcript Data"
    },
    {
      "id": "is-your-room-ready",
      "label": "Is Your Room Ready?"
    },
    {
      "id": "a-pilot-test-plan",
      "label": "A Pilot Test Plan"
    },
    {
      "id": "faq",
      "label": "Frequently Asked Questions"
    }
  ],
  "service": {
    "kicker": "Service",
    "heading": "Video Conferencing Solutions",
    "text": "Teams Rooms and Zoom Rooms designed and supported by AVIXA-certified AV engineers.",
    "cta": {
      "text": "See video conferencing",
      "href": "/video-conferencing-solutions"
    }
  },
  "cta": {
    "heading": "Planning AI-ready meeting rooms?\nStart with one pilot room.",
    "text": "We will check your rooms, platform and licenses and set up a pilot with clear tests for each feature.",
    "buttons": [
      {
        "text": "Plan an AI room pilot",
        "href": "/contact-it-services-dubai",
        "variant": "white"
      },
      {
        "text": "See video conferencing",
        "href": "/video-conferencing-solutions",
        "variant": "line"
      }
    ]
  },
  "keepReading": [
    "smart-boardroom-solutions-dubai-vs-traditional-meeting-room",
    "overcoming-video-conferencing-challenges-with-advanced-tech",
    "balancing-av-budget-prioritizing-audio"
  ]
};
