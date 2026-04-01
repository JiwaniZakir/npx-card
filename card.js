#!/usr/bin/env node

'use strict'

const boxen   = require("boxen");
const chalk   = require("chalk");
const inquirer = require("inquirer");
const clear   = require("clear");
const open    = require("open");

clear();

// ─── Business card ───────────────────────────────────────────────────────────

const card = boxen(
  [
    chalk.bold.cyan("  Zakir Jiwani"),
    "",
    `${chalk.white("Work")}      Building ${chalk.cyan("autonomous AI systems")}`,
    `${chalk.white("Role")}      Founder @ ${chalk.yellow("The Foundry PHL")}`,
    `${chalk.white("School")}    Drexel University · CS`,
    "",
    `${chalk.white("GitHub")}    ${chalk.dim("github.com/JiwaniZakir")}`,
    `${chalk.white("LinkedIn")}  ${chalk.dim("linkedin.com/in/zakirjiwani")}`,
    `${chalk.white("X")}         ${chalk.dim("x.com/jiwzakir")}`,
    `${chalk.white("Web")}       ${chalk.dim("thefoundryphl.com")}`,
    "",
    chalk.dim("  npx zakirjiwani"),
  ].join("\n"),
  { padding: 1, margin: 1, borderStyle: "round", borderColor: "cyan" }
);

console.log(card);

// ─── Email flow ──────────────────────────────────────────────────────────────

async function emailFlow() {
  console.log();

  const { name } = await inquirer.prompt([{
    type: "input",
    name: "name",
    message: "Your name:",
    validate: v => v.trim().length > 0 || "Please enter your name"
  }]);

  const { reason } = await inquirer.prompt([{
    type: "list",
    name: "reason",
    message: "What's this about?",
    choices: [
      { name: "🤝  Collaboration opportunity",    value: "Collaboration"    },
      { name: "💼  Job / internship opportunity", value: "Job Opportunity"  },
      { name: "🚀  Project idea",                 value: "Project Idea"     },
      { name: "🏢  The Foundry PHL",              value: "The Foundry PHL"  },
      { name: "💬  Just saying hi",               value: "Hi"               },
      { name: "✏️   Something else",               value: "Hello"            },
    ]
  }]);

  const { message } = await inquirer.prompt([{
    type: "input",
    name: "message",
    message: "Your message:",
    validate: v => v.trim().length > 0 || "Please enter a message"
  }]);

  const subject = encodeURIComponent(`[${reason}] from ${name}`);
  const body    = encodeURIComponent(
    `Hi Zakir,\n\n${message}\n\nBest,\n${name}`
  );

  await open(`mailto:zj77@drexel.edu?subject=${subject}&body=${body}`);
  console.log(
    "\n" +
    chalk.green("✓") +
    "  Your email client is open — everything's filled in, just hit send!\n"
  );
}

// ─── Main menu ────────────────────────────────────────────────────────────────

async function main() {
  const { action } = await inquirer.prompt([{
    type: "list",
    name: "action",
    message: "What would you like to do?",
    choices: [
      {
        name: `📅  Schedule a ${chalk.cyan.bold("30-min meeting")}`,
        value: "meeting"
      },
      {
        name: `✉️   Send me an ${chalk.yellow.bold("email")}`,
        value: "email"
      },
      {
        name: `💼  Connect on ${chalk.blue.bold("LinkedIn")}`,
        value: "linkedin"
      },
      {
        name: `🐦  Follow on ${chalk.bold("X / Twitter")}`,
        value: "x"
      },
      {
        name: `🌐  Visit ${chalk.yellow.bold("The Foundry PHL")}`,
        value: "web"
      },
      {
        name:  "👋  Just exit",
        value: "exit"
      }
    ]
  }]);

  switch (action) {
    case "meeting":
      await open("https://cal.com/zakirjiwani/30min");
      console.log("\n📅  " + chalk.cyan("Booking page open") + " — pick a time and it'll land on both our calendars!\n");
      break;

    case "email":
      await emailFlow();
      break;

    case "linkedin":
      await open("https://linkedin.com/in/zakirjiwani");
      console.log("\n👋  See you there!\n");
      break;

    case "x":
      await open("https://x.com/jiwzakir");
      console.log("\n👋  Thanks for the follow!\n");
      break;

    case "web":
      await open("https://thefoundryphl.com");
      console.log("\n🚀  Let's build something!\n");
      break;

    default:
      console.log("\n👋  Until next time!\n");
  }
}

main();
