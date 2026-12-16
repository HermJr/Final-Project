const postListEl = document.querySelector('.post-list');
const id = localStorage.getItem("title")

async function onSearchChange(event) {
  const id = event.target.value;
  renderPost(title)
}

async function renderPost() {
  const posts = await fetch(`https://omdbapi.com/?apikey=c0f710a4&s=dogs`)
  const postData = await posts.json();
  postListEl.innerHTML = postData.map(post => postHTML(post)).join('');
}

function postHTML(post) {
  return `
    <div class="posts">
      <div class="post__title">
        ${post.title}
      </div>
      <p class="post__body">
        ${post.body}
      </p>
    </div>
  `
}

renderPost(title);