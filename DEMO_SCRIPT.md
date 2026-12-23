# Demo script: Voice Multi Automation

Video: [watch the video](https://sreechakra180.github.io/project-videos/voice-multi/) (2:51, 1080p)

| Time | On screen | Narration |
|---|---|---|
| 0:00 | The idea, on the live app | A voice assistant hears you, but you do not see what it understood. |
| 0:04 | The idea, on the live app | This tool shows the exact action. There is no microphone here, so I type: search YouTube for flask tutorial. |
| 0:12 | The idea, on the live app | Open Gmail works too. A command it does not know is called unknown. |
| 0:17 | What it can do | These are the main features. Speech input in Chrome. Typed commands as a fallback. Commands become readable JSON actions. |
| 0:26 | What it can do | Also: log of everything processed. Optional chat backend. |
| 0:31 | Architecture | A command comes in by voice, or by keyboard. |
| 0:34 | Architecture | One small function turns it into an action. |
| 0:38 | Architecture | The action is only shown in a log. Nothing opens by itself. |
| 0:43 | One run, step by step | Here is one run, step by step. Speak or type a command. The processor matches a rule. |
| 0:50 | One run, step by step | Then: a JSON action is created. The log shows it with a link. |
| 0:55 | How the code is organised | The code has 5 main parts: app, voice control, rules, log and backend. |
| 1:01 | How the code is organised | The best place to start reading is the first one. Its job: keeps the log. |
| 1:07 | All the rules | This is the whole brain, in seventeen lines. If the sentence contains search YouTube for, the rest is the search. |
| 1:15 | All the rules | If no rule fits, it returns unknown. It never guesses. |
| 1:20 | The rules, tested | I run four sentences through the real function. The first one works. |
| 1:25 | The rules, tested | But look at the third. I say please first, and the word please lands in the search. |
| 1:31 | Listening | The browser does the listening, with Indian English as the language. |
| 1:35 | Listening | A typed command wins over the spoken one. I added the text field, so it also works without a microphone. |
| 1:42 | The optional server | There is also a small chat server, but the page does not use it. Remove it, or connect it, so that nobody is confused. |
| 1:51 | Design choices | Why is it built this way? Rules instead of a model, so results are predictable. |
| 1:56 | Design choices | Another choice: actions are shown and never run automatically. |
| 2:01 | Size and tools | It is built with React, Vite, Web Speech API, Express and Groq API. |
| 2:07 | Size and tools | In total, it has about 589 lines of code in 29 files. There are no automated tests yet. |
| 2:15 | What a reviewer should know | It knows two commands. With more, a list of rules is easier to read than many ifs. |
| 2:21 | What a reviewer should know | Take the text after the command, not everything around it. |
| 2:25 | What a reviewer should know | There are no test files yet. The four sentences you saw would be a perfect start. |
| 2:31 | What a reviewer should know | Speech works in Chrome, and there it may be sent to Google. |
| 2:35 | Run it yourself | To run it yourself, there is one command. You find it in the README. |
| 2:40 | Run it yourself | Its status today: completed, live tested with typed commands. |
| 2:45 | Closing card | Small, clear and predictable. Next: more commands, and a button that runs them. |

<!-- detailed-video:end -->
