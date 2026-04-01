#!/usr/bin/env node

'use strict'

const boxen = require("boxen");
const chalk = require("chalk");
const inquirer = require("inquirer");
const clear = require("clear");
const open = require("open");

clear();

const prompt = inquirer.createPromptModule();

const questions = [
  {
    type: "list",
    name: "action",
    message: "What would you like to do?",
    choices: [
      {
        name: `Connect on ${chalk.blue.bold("LinkedIn")}`,
        value: () => {
          open("https://linkedin.com/in/zakirjiwani");
          console.log("\n👋  See you there!\n");
        }
      },
      {
        name: `Follow on ${chalk.bold("X / Twitter")}`,
        value: () => {
          open("https://x.com/jiwzakir");
          console.log("\n👋  Thanks for the follow!\n");
        }
      },
      {
        name: `Visit ${chalk.yellow.bold("The Foundry PHL")}`,
        value: () => {
          open("https://thefoundryphl.com");
          console.log("\n🚀  Let's build something!\n");
        }
      },
      {
        name: `Send an ${chalk.red.bold("Email")}`,
        value: () => {
          open("mailto:zj77@drexel.edu");
          console.log("\n📬  Talk soon!\n");
        }
      },
      {
        name: "Just exit",
        value: () => {
          console.log("\n👋  Until next time!\n");
        }
      }
    ]
  }
];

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
  {
    padding: 1,
    margin: 1,
    borderStyle: "round",
    borderColor: "cyan",
  }
);

console.log(card);
prompt(questions).then(answer => answer.action());
