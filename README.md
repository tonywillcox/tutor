# Tutor

Free practice for what kids are studying in class right now: questions built from the real study guide, a grade by section, and a lesson on every miss.

Live at **https://tutor.willcoxlabs.com**

## Add a course for your kid's class

Have a blank study guide or practice sheet? Turn it into a course and send a pull request: [CONTRIBUTING.md](CONTRIBUTING.md). Or fix something on the [to-do list](TODO.md).

## Run it

```sh
npm ci
npm test                # builds and checks every course, then unit tests
npm run serve           # http://localhost:5173
```

No framework and no build step for the app: `site/` is served as is.

## License

Course content (questions, answers, explanations, tables), wherever it sits in `content/`: [CC BY 4.0](LICENSE-COURSES). Code: [MIT](LICENSE). Credit: "Tutor contributors, tutor.willcoxlabs.com".
