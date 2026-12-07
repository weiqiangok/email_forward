export default {
  async email(message, env, ctx) {

    // 获取邮件信息
    const from = message.from;
    const to = message.to;
    const subject = message.headers.get("subject");

    console.log({
      from,
      to,
      subject
    });

    // 自定义你的业务逻辑
    // ...

    // 转发邮件
    await message.forward(env.DEFAULT_DEST);
  }
};
