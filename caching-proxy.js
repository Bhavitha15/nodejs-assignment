const exp = require('express');
const ax = require('axios');
const redis = require('redis');

const app = exp();
const PORT = 8080;

const rc = redis.createClient({
  url: 'redis://localhost:6379'
});

rc.connect().then(() => {
  console.log('Connected to Redis');
}).catch(console.error);

const time = 600; 
const url= 'https://jsonplaceholder.typicode.com/posts';
app.get('/posts', async (req, res) => {
  const key = 'posts';

  try {
    const cached = await rc.get(key);

    if (cached) {
      console.log('Served all posts from cache');
      return res.status(200).json(JSON.parse(cached));
    }

    const response = await ax.get(url);
    await rc.setEx(key, time, JSON.stringify(response.data));

    console.log('Fetched all posts from API');
    res.status(200).json(response.data);

  } catch (err) {
    res.status(500).json({ error: 'Something went wrong' });
  }
});
app.get('/posts/:id', async (req, res) => {
  const { id } = req.params;
  const key = post:${id};

  try {
    const cached = await rc.get(key);

    if (cached) {
      console.log(Served post ${id} from cache);
      return res.status(200).json(JSON.parse(cached));
    }

    const response = await ax.get(${url}/${id});
    await rc.setEx(key, time, JSON.stringify(response.data));

    console.log(Fetched post ${id} from API);
    res.status(200).json(response.data);

  } catch (err) {
    res.status(500).json({ error: 'Something went wrong' });
  }
});

app.listen(PORT, () => {
  console.log(Server running at http://localhost:${PORT});
});
