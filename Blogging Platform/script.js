const blogForm = document.getElementById('blogForm');
const blogPostsContainer = document.getElementById('blogPosts');

let posts = [];

function renderPosts() {
    blogPostsContainer.innerHTML = '';
    posts.forEach((post,index)=>{
        const card = document.createElement('div');
        card.classList.add('post-card');
        card.innerHTML = `
            <h3>${post.title}</h3>
            <p>${post.content}</p>
            <button class="edit-btn" onclick="editPost(${index})">Edit</button>
            <button class="delete-btn" onclick="deletePost(${index})">Delete</button>
        `;
        blogPostsContainer.appendChild(card);
    });
}

function editPost(index){
    const post = posts[index];
    const newTitle = prompt("Edit Title:", post.title);
    const newContent = prompt("Edit Content:", post.content);
    if(newTitle && newContent){
        posts[index] = {title:newTitle, content:newContent};
        renderPosts();
    }
}

function deletePost(index){
    if(confirm("Are you sure you want to delete this post?")){
        posts.splice(index,1);
        renderPosts();
    }
}

blogForm.addEventListener('submit',function(e){
    e.preventDefault();
    const title = document.getElementById('title').value.trim();
    const content = document.getElementById('content').value.trim();
    if(title && content){
        posts.push({title,content});
        renderPosts();
        blogForm.reset();
    }
});