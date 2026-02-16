// Global variables
let currentStoryIndex = 0;
const stories = [
    { id: 'fahim', name: 'Fahim', element: document.getElementById('fahim'), imgSrc: './photos/what-is-meant-by-backend-developer.jpg' },
    { id: 'fuhad', name: 'Fuhad', element: document.getElementById('fuhad'), imgSrc: './photos/images (1).jfif' },
    { id: 'mahdi', name: 'Mahdi', element: document.getElementById('mahdi'), imgSrc: './photos/images.jfif' }
];

const container = document.getElementById('container');
const originalContent = {
    imgContainer: document.getElementById('img-container'),
    post: document.getElementById('post'),
    postContent: document.getElementById('post-content'),
    likeComment: document.getElementById('like-comment')
};

// Create navigation buttons
const btnRight = document.createElement('button');
btnRight.innerText = '>';
btnRight.style.padding = '20px';
btnRight.style.borderRadius = '50%';
btnRight.style.position = 'absolute';
btnRight.style.top = '45%';
btnRight.style.right = '10px';
btnRight.style.zIndex = '100';
btnRight.style.cursor = 'pointer';
btnRight.style.display = 'none'; // Initially hidden

const btnLeft = document.createElement('button');
btnLeft.innerText = '<';
btnLeft.style.padding = '20px';
btnLeft.style.borderRadius = '50%';
btnLeft.style.position = 'absolute';
btnLeft.style.top = '45%';
btnLeft.style.left = '10px';
btnLeft.style.zIndex = '100';
btnLeft.style.cursor = 'pointer';
btnLeft.style.display = 'none'; // Initially hidden

container.style.position = 'relative';
container.appendChild(btnRight);
container.appendChild(btnLeft);

// Function to show story
function showStory(index) {
    // Remove any existing story image
    const existingStoryImg = document.querySelector('.story-fullscreen');
    if (existingStoryImg) {
        existingStoryImg.remove();
    }
    
    // Create and show new story image
    const storyImg = document.createElement('img');
    storyImg.src = stories[index].imgSrc;
    storyImg.className = 'story-fullscreen';
    storyImg.style.width = '100%';
    storyImg.style.height = '100%';
    storyImg.style.objectFit = 'cover';
    storyImg.style.position = 'absolute';
    storyImg.style.top = '0';
    storyImg.style.left = '0';
    storyImg.style.zIndex = '50';
    
    container.appendChild(storyImg);
    
    // Show/hide navigation buttons based on position
    btnLeft.style.display = index > 0 ? 'block' : 'none';
    btnRight.style.display = index < stories.length - 1 ? 'block' : 'none';
}

// Function to hide original content and show story view
function enterStoryMode(index) {
    // Hide original content
    originalContent.imgContainer.style.display = 'none';
    originalContent.post.style.display = 'none';
    originalContent.postContent.style.display = 'none';
    originalContent.likeComment.style.display = 'none';
    
    // Show the story
    currentStoryIndex = index;
    showStory(currentStoryIndex);
}

// Function to exit story mode and show original content
function exitStoryMode() {
    // Show original content
    originalContent.imgContainer.style.display = 'flex';
    originalContent.post.style.display = 'flex';
    originalContent.postContent.style.display = 'block';
    originalContent.likeComment.style.display = 'flex';
    
    // Hide navigation buttons
    btnLeft.style.display = 'none';
    btnRight.style.display = 'none';
    
    // Remove story image
    const storyImg = document.querySelector('.story-fullscreen');
    if (storyImg) {
        storyImg.remove();
    }
}

// Add click event listeners to story thumbnails
stories.forEach((story, index) => {
    story.element.addEventListener('click', function() {
        enterStoryMode(index);
        
        // Auto exit after 5 seconds (optional)
        setTimeout(() => {
            if (document.querySelector('.story-fullscreen')) {
                exitStoryMode();
            }
        }, 5000);
    });
});

// Next button functionality
btnRight.addEventListener('click', function() {
    if (currentStoryIndex < stories.length - 1) {
        currentStoryIndex++;
        showStory(currentStoryIndex);
    }
});

// Previous button functionality
btnLeft.addEventListener('click', function() {
    if (currentStoryIndex > 0) {
        currentStoryIndex--;
        showStory(currentStoryIndex);
    }
});

// Optional: Click on story image to exit
container.addEventListener('click', function(e) {
    if (e.target.classList.contains('story-fullscreen')) {
        exitStoryMode();
    }
});

// Optional: Keyboard navigation
document.addEventListener('keydown', function(e) {
    if (document.querySelector('.story-fullscreen')) {
        if (e.key === 'ArrowRight') {
            if (currentStoryIndex < stories.length - 1) {
                currentStoryIndex++;
                showStory(currentStoryIndex);
            }
        } else if (e.key === 'ArrowLeft') {
            if (currentStoryIndex > 0) {
                currentStoryIndex--;
                showStory(currentStoryIndex);
            }
        } else if (e.key === 'Escape') {
            exitStoryMode();
        }
    }
});


// like comment feature 
const like = document.getElementById('like')
const likeIcon = document.getElementById('like-icon') 

like.addEventListener("click",function(){
    likeIcon.style.color = 'red'
    likeIcon.style.transform = 'translate(0%,-50%) scale(1.5)'
     setTimeout(function(){
       likeIcon.style.transform = 'scale(1)'
    },2000)
})

const comment = document.getElementById('comment')

comment.addEventListener("click",function(){
    const commentBox = document.getElementById('comment-box')
    const submit = document.getElementById('submit')

    commentBox.style.display = 'block'
    submit.style.display = 'inline'

    submit.addEventListener("click",function(){
        commentBox.remove()
        submit.remove()

        const user = document.createElement('h3')
        user.innerText = 'User Commented :'
        const newComment = document.createElement('p')
        newComment.innerText = commentBox.value

        user.style.marginLeft = '30px'
        newComment.style.marginLeft = '50px'
        newComment.style.marginTop = '-10px'
        newComment.style.backgroundColor = 'wheat'
        newComment.style.width = '400px'
        newComment.style.height = '70px'
        newComment.style.overflowX = 'hidden'
        newComment.style.overflowY = 'auto'

        container.appendChild(user)
        container.appendChild(newComment)
    })

    let off  = 1;
    if(off === 1){
        comment.addEventListener("click",function(){
            commentBox.style.display = 'none'
            submit.style.display = 'none'
        })
    }
    
  
    
})







    















//   const btnLeft = document.createElement('button')
//     container.appendChild(btnLeft)
//     btnRight.innerText = '>'
//     btnRight.style.padding = '20px'
//     btnRight.style.borderRadius = '50%'
//     container.style.position = 'relative'
//     btnRight.style.position = 'absolute'
//     btnRight.style.top = '45%'
//     btnRight.style.right = '0'