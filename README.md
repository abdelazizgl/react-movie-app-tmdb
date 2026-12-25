# Movie app

React app on top of the [TMDB](https://www.themoviedb.org/) API. The interface is in French.

- popular movies on the home page
- search by title
- a details page for each movie
- a form to add your own movies with a picture, saved in the browser's local storage

## Run it

You need a free TMDB API key.

```bash
npm install
cp .env.example .env   # then put your key in .env
npm run dev
```

Vite puts the key in the built JavaScript, so anyone using a deployed version can read it. Fine for a local project, but a public site would need a small backend in between.

This product uses the TMDB API but is not endorsed or certified by TMDB.
