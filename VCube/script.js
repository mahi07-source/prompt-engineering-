
console.log("VCube is running!");

// ========================================
// 1. YOUTUBE DATA API CONFIGURATION
// ========================================

const YOUTUBE_API_KEY = "AIzaSyBISuDJqHQwe_zOGRPlB9ja_zNVli9ZVmw";

// Fetch real videos from YouTube
async function fetchYouTubeVideos(query) {
    const params = new URLSearchParams({
        part: "snippet",
        type: "video",
        maxResults: "12",
        q: query,
        key: YOUTUBE_API_KEY
    });

    try {
        const response = await fetch(
            `https://www.googleapis.com/youtube/v3/search?${params.toString()}`
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.error?.message || `YouTube API request failed (${response.status}).`
            );
        }

        return (data.items || []).map(item => ({
            id: item.id.videoId,
            title: item.snippet.title,
            channel: item.snippet.channelTitle,
            category: "YouTube",
            views: "YouTube video",
            description: item.snippet.description
        }));

    } catch (error) {
        if (error instanceof Error) {
            throw error;
        }

        throw new Error("Unable to connect to YouTube.");
    }
}

// ========================================
// 2. SAMPLE VIDEOS
// ========================================

const videos = [
    {
        id: "dQw4w9WgXcQ",
        title: "Popular Music Video",
        channel: "VCube Music",
        category: "Music",
        views: "1.2M views",
        description: "Enjoy this popular music video."
    },
    {
        id: "jNQXAC9IVRw",
        title: "First Video on YouTube",
        channel: "Internet Archive",
        category: "Education",
        views: "8.4M views",
        description: "A famous video from internet history."
    },
    {
        id: "aqz-KE-bpKQ",
        title: "Animated Short Film",
        channel: "Animation Studio",
        category: "Entertainment",
        views: "540K views",
        description: "Watch this animated short film."
    },
    {
        id: "ScMzIvxBSi4",
        title: "Relaxing Music",
        channel: "Study Music",
        category: "Music",
        views: "2.1M views",
        description: "Relax and enjoy the music."
    },
    {
        id: "ysz5S6PUM-U",
        title: "Video Editing Tutorial",
        channel: "Creator Academy",
        category: "Education",
        views: "87K views",
        description: "Learn basic video editing."
    },
    {
        id: "M7lc1UVf-VE",
        title: "Learn Web Development",
        channel: "Code Academy",
        category: "Technology",
        views: "320K views",
        description: "Learn about web development."
    }
];

// ========================================
// 3. WEBSITE DATA
// ========================================

let currentVideo = null;

function loadData(key, fallback) {
    try {
        return JSON.parse(localStorage.getItem(key)) || fallback;
    } catch {
        return fallback;
    }
}

function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

let historyList = loadData("history", []);
let liked = loadData("liked", []);
let watchLater = loadData("watchLater", []);
let subscriptions = loadData("subscriptions", []);
let comments = loadData("comments", {});
let uploads = loadData("uploads", []);

let localObjectUrls = new Map();
let youtubeSearchResults = [];

// ========================================
// 4. GET ALL VIDEOS
// ========================================

function getAllVideos() {
    return [...youtubeSearchResults, ...videos, ...uploads];
}

function videoKey(video) {
    return video.uid || video.id;
}

// ========================================
// 5. DISPLAY VIDEOS
// ========================================

function displayVideos(videoList, emptyMessage = "No videos found!") {
    const grid = document.getElementById("videoGrid");

    if (!grid) return;

    grid.innerHTML = "";

    if (!videoList || videoList.length === 0) {
        const message = document.createElement("h3");
        message.textContent = emptyMessage;
        grid.appendChild(message);
        return;
    }

    videoList.forEach(video => {
        const card = document.createElement("div");
        card.className = "video-card";

        const thumbnail = document.createElement("img");

        thumbnail.src = video.local
            ? "https://placehold.co/640x360?text=VCube+Upload"
            : `https://img.youtube.com/vi/${video.id}/hqdefault.jpg`;

        thumbnail.alt = video.title;

        thumbnail.onerror = function () {
            this.onerror = null;
            this.src = "https://placehold.co/640x360?text=VCube+Video";
        };

        const title = document.createElement("h3");
        title.textContent = video.title;

        const info = document.createElement("p");
        info.textContent =
            `${video.channel} • ${video.views || "New video"}`;

        card.append(thumbnail, title, info);

        card.onclick = () => playVideo(video);

        grid.appendChild(card);
    });
}

// ========================================
// 6. SEARCH YOUTUBE VIDEOS
// ========================================

async function searchVideos() {
    const input = document.getElementById("searchInput");

    if (!input) return;

    const query = input.value.trim();

    if (!query) {
        displayVideos([...videos, ...uploads]);
        return;
    }

    const grid = document.getElementById("videoGrid");

    document.getElementById("pageTitle").textContent =
        "YouTube Search Results";

    if (grid) {
        grid.innerHTML = "<p>Searching YouTube...</p>";
    }

    const searchTerms = query.toLowerCase().split(/\s+/).filter(Boolean);
    const localResults = [...videos, ...uploads].filter(video => {
        const searchableText = [
            video.title,
            video.channel,
            video.category,
            video.description
        ].join(" ").toLowerCase();

        return searchTerms.every(term => searchableText.includes(term));
    });

    try {
        const results = await fetchYouTubeVideos(query);
        youtubeSearchResults = results;

        const resultIds = new Set(results.map(videoKey));
        const combinedResults = [
            ...results,
            ...localResults.filter(video => !resultIds.has(videoKey(video)))
        ];

        displayVideos(
            combinedResults,
            `No videos found for "${query}".`
        );
    } catch (error) {
        console.error("YouTube search failed:", error);
        youtubeSearchResults = [];

        const grid = document.getElementById("videoGrid");
        const errorMessage = error instanceof Error
            ? error.message
            : "Check your internet connection and YouTube API settings.";

        if (localResults.length > 0) {
            displayVideos(localResults);
        } else if (grid) {
            displayVideos([], "YouTube search is temporarily unavailable.");
        }

        if (grid) {
            const notice = document.createElement("p");
            notice.textContent =
                `YouTube search could not connect (${errorMessage}). `;

            const link = document.createElement("a");
            link.href = `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.textContent = "Search directly on YouTube";

            notice.appendChild(link);
            grid.prepend(notice);
        }
    }
}

// ========================================
// 7. CATEGORY FILTER
// ========================================

function filterCategory(category) {
    const all = getAllVideos();

    const result = category === "All"
        ? all
        : all.filter(video => video.category === category);

    document.getElementById("pageTitle").textContent = category;

    displayVideos(result);
}

// ========================================
// 8. SIDEBAR PAGES
// ========================================

function showPage(page) {
    const all = getAllVideos();

    let result = all;

    if (page === "History") {
        result = historyList
            .map(id => all.find(video => videoKey(video) === id))
            .filter(Boolean);
    }

    if (page === "Liked Videos") {
        result = all.filter(video =>
            liked.includes(videoKey(video))
        );
    }

    if (page === "Watch Later") {
        result = all.filter(video =>
            watchLater.includes(videoKey(video))
        );
    }

    if (page === "Subscriptions") {
        result = all.filter(video =>
            subscriptions.includes(video.channel)
        );
    }

    if (page === "Shorts") {
        result = all.slice(0, 3);
    }

    document.getElementById("pageTitle").textContent = page;

    displayVideos(result);
}

// ========================================
// 9. PLAY VIDEO
// ========================================

function playVideo(video) {
    currentVideo = video;

    const id = videoKey(video);

    historyList = [
        id,
        ...historyList.filter(item => item !== id)
    ];

    saveData("history", historyList);

    document.getElementById("videoTitle").textContent =
        video.title;

    document.getElementById("videoDescription").textContent =
        video.description || "";

    const player = document.getElementById("videoPlayer");

    player.innerHTML = "";

    if (video.local) {
        const url = localObjectUrls.get(id);

        if (!url) {
            player.textContent =
                "Please upload this video again to play it.";
        } else {
            const element = document.createElement("video");

            element.src = url;
            element.controls = true;
            element.autoplay = true;

            player.appendChild(element);
        }

    } else {
        const iframe = document.createElement("iframe");

        iframe.src =
            `https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1`;

        iframe.allow =
            "autoplay; encrypted-media; picture-in-picture";

        iframe.allowFullscreen = true;
        iframe.title = video.title;

        player.appendChild(iframe);
    }

    displayComments();

    document.getElementById("videoModal").style.display = "block";
}

// ========================================
// 10. CLOSE VIDEO
// ========================================

function closeVideo() {
    document.getElementById("videoModal").style.display = "none";

    document.getElementById("videoPlayer").innerHTML = "";

    currentVideo = null;
}

// ========================================
// 11. LIKE VIDEO
// ========================================

function likeVideo() {
    if (!currentVideo) return;

    const id = videoKey(currentVideo);

    liked = liked.includes(id)
        ? liked.filter(item => item !== id)
        : [...liked, id];

    saveData("liked", liked);

    alert("Like updated!");
}

// ========================================
// 12. DISLIKE VIDEO
// ========================================

function dislikeVideo() {
    alert("Thanks for your feedback!");
}

// ========================================
// 13. WATCH LATER
// ========================================

function saveLater() {
    if (!currentVideo) return;

    const id = videoKey(currentVideo);

    watchLater = watchLater.includes(id)
        ? watchLater.filter(item => item !== id)
        : [...watchLater, id];

    saveData("watchLater", watchLater);

    alert("Watch Later updated!");
}

// ========================================
// 14. SUBSCRIBE
// ========================================

function subscribe() {
    if (!currentVideo) return;

    const channel = currentVideo.channel;

    subscriptions = subscriptions.includes(channel)
        ? subscriptions.filter(item => item !== channel)
        : [...subscriptions, channel];

    saveData("subscriptions", subscriptions);

    alert("Subscription updated!");
}

// ========================================
// 15. SHARE VIDEO
// ========================================

async function shareVideo() {
    if (!currentVideo) return;

    const link = currentVideo.local
        ? location.href
        : `https://youtu.be/${currentVideo.id}`;

    try {
        await navigator.clipboard.writeText(link);

        alert("Video link copied!");

    } catch {
        prompt("Copy this video link:", link);
    }
}

// ========================================
// 16. COMMENTS
// ========================================

function displayComments() {
    if (!currentVideo) return;

    const container = document.getElementById("commentsList");

    if (!container) return;

    container.innerHTML = "";

    const list = comments[videoKey(currentVideo)] || [];

    list.forEach(comment => {
        const item = document.createElement("p");

        item.className = "comment";
        item.textContent = "You: " + comment;

        container.appendChild(item);
    });
}

// ========================================
// 17. UPLOAD VIDEO
// ========================================

function openUpload() {
    document.getElementById("uploadModal").style.display = "block";
}

function closeUpload() {
    document.getElementById("uploadModal").style.display = "none";
}

// ========================================
// 18. DARK / LIGHT MODE
// ========================================

function toggleTheme() {
    document.body.classList.toggle("light-mode");
}

// ========================================
// 19. PAGE INITIALIZATION
// ========================================

document.addEventListener("DOMContentLoaded", function () {

    // COMMENTS FORM

    const commentForm = document.getElementById("commentForm");

    if (commentForm) {
        commentForm.addEventListener("submit", function (event) {

            event.preventDefault();

            if (!currentVideo) return;

            const input =
                document.getElementById("commentInput");

            const text = input.value.trim();

            if (!text) return;

            const id = videoKey(currentVideo);

            comments[id] = comments[id] || [];

            comments[id].unshift(text);

            saveData("comments", comments);

            input.value = "";

            displayComments();
        });
    }

    // UPLOAD FORM

    const uploadForm = document.getElementById("uploadForm");

    if (uploadForm) {
        uploadForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const file =
                document.getElementById("videoFile").files[0];

            if (!file) {
                alert("Please select a video.");
                return;
            }

            if (!file.type.startsWith("video/")) {
                alert("Please select a valid video file.");
                return;
            }

            const uid = "local_" + Date.now();

            const objectUrl = URL.createObjectURL(file);

            localObjectUrls.set(uid, objectUrl);

            const video = {
                uid: uid,
                local: true,
                title:
                    document.getElementById("uploadTitle").value.trim()
                    || file.name,
                description:
                    document.getElementById("uploadDescription").value.trim(),
                category:
                    document.getElementById("uploadCategory").value,
                channel: "You",
                views: "0 views"
            };

            uploads.unshift(video);

            saveData("uploads", uploads);

            uploadForm.reset();

            closeUpload();

            displayVideos(getAllVideos());

            alert("Your video has been added to VCube!");
        });
    }

    // SEARCH USING ENTER KEY

    const searchInput = document.getElementById("searchInput");

    if (searchInput) {
        searchInput.addEventListener("keydown", function (event) {
            if (event.key === "Enter") {
                searchVideos();
            }
        });
    }

    // INITIAL DISPLAY

    displayVideos([...videos, ...uploads]);

    // LOAD YOUTUBE VIDEOS ON HOME PAGE

    fetchYouTubeVideos("technology tutorials").then(results => {
        if (results.length > 0) {
            youtubeSearchResults = results;
            displayVideos([...results, ...uploads]);
        }
    });

});
