import { Listener } from "@sapphire/framework";
import { Events, type Message } from "discord.js";
import { config } from "../../config/app.ts";

const answers = [
  "It is certain.",
  "Yes, definitely.",
  "All signs point to yes.",
  "The pandas approve.",
  "Ask again later.",
  "The future is blurry.",
  "Cannot predict now.",
  "Don't count on it.",
  "My sources say no.",
  "Very doubtful.",
  "Absolutely not.",
];

export class EightBall extends Listener {
  constructor(context: Listener.LoaderContext, options: Listener.Options) {
    super(context, {
      ...options,
      event: Events.MessageCreate,
      enabled: config.modules.macros.enabled,
    });
  }

  public async run(message: Message) {
    if (message.author.bot) return;

    const prefix = config.settings.prefixes.macros.find((p) =>
      message.content.startsWith(p),
    );
    if (!prefix) return;

    const match = /^8ball(?:\s+(.*))?$/is.exec(
      message.content.slice(prefix.length),
    );
    if (!match || !message.channel.isSendable()) return;

    if (config.modules.macros.deleteOG) await message.delete();

    const answer = match[1]?.trim()
      ? answers[Math.floor(Math.random() * answers.length)]
      : `Ask a yes/no question, like \`${prefix}8ball Will my code compile?\``;
    await message.channel.send(`🎱 ${answer}`);
  }
}
