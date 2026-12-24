# Demo script: Voice Multi Automation

Video: [watch the video](https://sreechakra180.github.io/project-videos/voice-multi/) (3:05, 1080p)

| Time | On screen | Narration |
|---|---|---|
| 0:00 | Say please, and it searches for please | Seventeen lines of code are the whole brain of this voice tool. One polite word is enough to confuse them. |
| 0:07 | The idea, on the live app | A voice assistant hears you, but you do not see what it understood. |
| 0:11 | The idea, on the live app | This tool shows the exact action. There is no microphone here, so I type: search YouTube for flask tutorial. |
| 0:19 | The idea, on the live app | Open Gmail works too. A command it does not know is called unknown. |
| 0:25 | What it can do | These are the main features. Speech input in Chrome. Typed commands as a fallback. Commands become readable JSON actions. |
| 0:35 | What it can do | Also: log of everything processed. Optional chat backend. |
| 0:41 | Architecture | A command comes in by voice, or by keyboard. |
| 0:44 | Architecture | One small function turns it into an action. |
| 0:48 | Architecture | The action is only shown in a log. Nothing opens by itself. |
| 0:53 | One run, step by step | Here is one run, step by step. Speak or type a command. The processor matches a rule. |
| 1:01 | One run, step by step | Then: a JSON action is created. The log shows it with a link. |
| 1:07 | How the code is organised | The code has 5 main parts: app, voice control, rules, log and backend. |
| 1:12 | How the code is organised | The best place to start reading is the first one. Its job: keeps the log. |
| 1:18 | All the rules | This is the whole brain, in seventeen lines. If the sentence contains search YouTube for, the rest is the search. |
| 1:26 | All the rules | If no rule fits, it returns unknown. It never guesses. |
| 1:32 | The rules, tested | I run four sentences through the real function. The first one works. |
| 1:37 | The rules, tested | But look at the third. I say please first, and the word please lands in the search. |
| 1:43 | Listening | The browser does the listening, with Indian English as the language. |
| 1:47 | Listening | A typed command wins over the spoken one. I added the text field, so it also works without a microphone. |
| 1:55 | The optional server | There is also a small chat server, but the page does not use it. Remove it, or connect it, so that nobody is confused. |
| 2:03 | Design choices | Why is it built this way? Rules instead of a model, so results are predictable. |
| 2:09 | Design choices | Another choice: actions are shown and never run automatically. |
| 2:14 | Size and tools | It is built with React, Vite, Web Speech API, Express and Groq API. |
| 2:19 | Size and tools | In total, it has about 589 lines of code in 29 files. There are no automated tests yet. |
| 2:28 | What a reviewer should know | It knows two commands. With more, a list of rules is easier to read than many ifs. |
| 2:34 | What a reviewer should know | Take the text after the command, not everything around it. |
| 2:38 | What a reviewer should know | There are no test files yet. The four sentences you saw would be a perfect start. |
| 2:44 | What a reviewer should know | Speech works in Chrome, and there it may be sent to Google. |
| 2:48 | Run it yourself | To run it yourself, there is one command. You find it in the README. |
| 2:53 | Run it yourself | Its status today: completed, live tested with typed commands. |
| 2:58 | Closing card | Small, clear and predictable. Next: more commands, and a button that runs them. |

<!-- detailed-video:end -->
