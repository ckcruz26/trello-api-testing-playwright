export class TrelloClient {
  constructor(private request: any) {}

  async get(path: string) {
    return this.request.get(
      `https://api.trello.com/1${path}&key=${process.env.API_KEY}&token=${process.env.SECURITY_TOKEN}`
    );
  }
}
