const express = require('express')
const app = express()
const port = 3000

const githubdata ={

  "login": "kumarpotli1983-pixel",
  "id": 234122660,
  "node_id": "U_kgDODfRtpA",
  "avatar_url": "https://avatars.githubusercontent.com/u/234122660?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/kumarpotli1983-pixel",
  "html_url": "https://github.com/kumarpotli1983-pixel",
  "followers_url": "https://api.github.com/users/kumarpotli1983-pixel/followers",
  "following_url": "https://api.github.com/users/kumarpotli1983-pixel/following{/other_user}",
  "gists_url": "https://api.github.com/users/kumarpotli1983-pixel/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/kumarpotli1983-pixel/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/kumarpotli1983-pixel/subscriptions",
  "organizations_url": "https://api.github.com/users/kumarpotli1983-pixel/orgs",
  "repos_url": "https://api.github.com/users/kumarpotli1983-pixel/repos",
  "events_url": "https://api.github.com/users/kumarpotli1983-pixel/events{/privacy}",
  "received_events_url": "https://api.github.com/users/kumarpotli1983-pixel/received_events",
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
  "following": 1,
  "created_at": "2025-09-24T05:54:04Z",
  "updated_at": "2025-09-24T05:54:04Z"
}

app.get('/github',(req,res)=>{
  res.json(githubdata)
})

app.get('/',(req,res)=>{
  res.send('Hello World');
})

app.get('/login',(req,res)=>{
  res.send('Hello World from login');
})

app.listen(port,()=>{
  console.log(`Example app listening on port ${port}`)
})

