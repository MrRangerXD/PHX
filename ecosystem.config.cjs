module.exports = {
  apps: [
    {
      name: "phx-panel",
      script: "npm",
      args: "run start",
      env: {
        NODE_ENV: "production",
        PORT: 6767,
      },
    },
  ],
};
