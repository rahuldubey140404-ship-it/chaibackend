require('dotenv').config()
const express = require('express');
const app = express();
const port = 4000;
const githubData={"login": "rahulkumardwivedi",
  "id": 75659883,
  "node_id": "MDQ6VXNlcjc1NjU5ODgz",
  "avatar_url": "https://avatars.githubusercontent.com/u/75659883?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/rahulkumardwivedi",
  "html_url": "https://github.com/rahulkumardwivedi",
  "followers_url": "https://api.github.com/users/rahulkumardwivedi/followers",
  "following_url": "https://api.github.com/users/rahulkumardwivedi/following{/other_user}",
  "gists_url": "https://api.github.com/users/rahulkumardwivedi/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/rahulkumardwivedi/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/rahulkumardwivedi/subscriptions",
  "organizations_url": "https://api.github.com/users/rahulkumardwivedi/orgs",
  "repos_url": "https://api.github.com/users/rahulkumardwivedi/repos",
  "events_url": "https://api.github.com/users/rahulkumardwivedi/events{/privacy}",
  "received_events_url": "https://api.github.com/users/rahulkumardwivedi/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": null,
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": null,
  "twitter_username": null,
  "public_repos": 2,
  "public_gists": 0,
  "followers": 0,
  "following": 0,
  "created_at": "2020-12-08T06:02:40Z",
  "updated_at": "2026-04-17T07:49:09Z"
}

app.get('/', (req, res) => {
  res.send('Hello World!');
});
app.get('/login', (req, res) => {
  res.send('<h1>please login at chai aur code');
});
app.get('/github', (req, res) => {
  res.json(githubData);
});

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`);
});