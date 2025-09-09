import { expect, test } from "@playwright/test";

test("Get All Members", async ({ request }) => {
  const response = await request.get(
    `https://api.trello.com/1/members/me/boards?key=${process.env.API_KEY}&token=${process.env.SECURITY_TOKEN}`
  );

  console.log("TC 001 - Get all Members");
  console.log("STATUS:", response.status());
  const body = await response.json();
  console.log("BODY:", body);

  expect(response.ok()).toBeTruthy();
  expect(response.status()).toBe(200);

  expect(Array.isArray(body)).toBeTruthy();
  expect(body.length).toBeGreaterThan(0);
});

test("Get A Specific Board", async ({ request }) => {
  const boradID = "68be944642099bedab1ba5ce";

  //can be remove if need to display all infos
  const paramOther = "id,name";
  const response = await request.get(
    `https://api.trello.com/1/boards/${boradID}?key=${process.env.API_KEY}&token=${process.env.SECURITY_TOKEN}&fields=${paramOther}`
  );

  console.log("TC 002 - Get A Specific Board");
  console.log("STATUS:", response.status());
  const body = await response.json();
  console.log("BODY:", body);

  expect(response.ok()).toBeTruthy();
  expect(response.status()).toBe(200);
  expect(body).toBeInstanceOf(Object);
});

test("Get A List on Board", async ({ request }) => {
  const boradID = "68be944642099bedab1ba5ce";

  const response = await request.get(
    `https://api.trello.com/1/boards/${boradID}/lists?key=${process.env.API_KEY}&token=${process.env.SECURITY_TOKEN}`
  );

  console.log("TC 003 - Get A List on Board");
  console.log("STATUS:", response.status());
  const body = await response.json();
  console.log("BODY:", body);

  expect(response.ok()).toBeTruthy();
  expect(response.status()).toBe(200);
  expect(body).toBeInstanceOf(Object);
});

test("Get Cards in a List", async ({ request }) => {

  const cardID = "68be944742099bedab1ba60d";
  const paramOther = "id,dateLastActivity,desc";

  const response = await request.get(
    `https://api.trello.com/1/lists/${cardID}/cards?key=${process.env.API_KEY}&token=${process.env.SECURITY_TOKEN}&fields=${paramOther}`
  );

  console.log("TC 004 - Get Cards in a List");
  console.log("STATUS:", response.status());
  const body = await response.json();
  console.log("BODY:", body);
});

test("Get a Specific Card", async ({ request }) => {
  const specificCardID = "68bfb828eab9bd278680f960";

  const response = await request.get(
    `https://api.trello.com/1/cards/${specificCardID}?key=${process.env.API_KEY}&token=${process.env.SECURITY_TOKEN}`
  );

  console.log("TC 005 - Get a Specific Card");
  console.log("STATUS:", response.status());
  const body = await response.json();
  console.log("BODY:", body);
});



test("Get A Specific Board - 400 Baq Request", async ({ request }) => {
  const boradID = "textInvalid";
  const boardNotExist = "68be944642099bedab1ba5ce123"; //to generate 404

  //can be remove if need to display all infos
  const paramOther = "id,name";
  const response = await request.get(
    `https://api.trello.com/1/boards/${boardNotExist}?key=${process.env.API_KEY}&token=${process.env.SECURITY_TOKEN}&fields=${paramOther}`
  );

  console.log("TC 006 - 400 Baq Request");
  console.log("STATUS:", response.status());
  console.log("STATUS TEXT:", (await response.body()).toLocaleString());

  expect(response.ok()).toBeFalsy(); // since 400 is not OK
  expect(response.status()).toBe(400); // check exact status

  expect(response.statusText()).toBe("Bad Request");
});


test("Get A Specific Board -  401 Unauthorized", async ({ request }) => {
    const boradID = "68be944642099bedab1ba5ce";
    const fakeToken = "faketoken_1234567890abcdef1234567890abcd"

    const response = await request.get(
      `https://api.trello.com/1/boards/${boradID}?key=${process.env.API_KEY}&token=${fakeToken}`
    );

    console.log("TC 007 -  401 Unauthorized");
    console.log("STATUS:", response.status());
    console.log("STATUS TEXT:", (await response.body()).toLocaleString());

    expect(response.ok()).toBeFalsy(); // since 401 is not OK
    expect(response.status()).toBe(401); // check exact status
    expect(response.statusText()).toBe("Unauthorized");

})

test("Get A Specific Board - 404 Not Found", async ({ request }) => {
  // Valid format pero fake board id
  const boardID = "abcdef123456abcdef123456";

  const response = await request.get(
    `https://api.trello.com/1/boards/${boardID}?key=${process.env.API_KEY}&token=${process.env.SECURITY_TOKEN}`
  );

  console.log("TC 008 - 404 Not Found");
  console.log("STATUS:", response.status());
  console.log("STATUS TEXT:", response.statusText);

  const body = await response.text(); // convert to string
  console.log("BODY:", body);

  // ✅ Correct assertions
  expect(response.ok()).toBeFalsy();
  expect(response.status()).toBe(404);
  expect(body).toContain("The requested resource was not found."); // check error message
});


