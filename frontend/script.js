fetch('http://localhost:3000/api/posts')
  .then(res => res.json())
  .then(posts => {
    const container = document.getElementById('posts');
    posts.forEach(p => {
      const div = document.createElement('div');
      div.className = 'post';
      div.innerHTML = `
        <h3>${p.author.username}</h3>
        <p>${p.content}</p>
        <small>Likes: ${p.likes.length}</small>
      `;
      container.appendChild(div);
    });
  });
