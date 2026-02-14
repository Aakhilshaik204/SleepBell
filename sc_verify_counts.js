const API_URL = 'http://localhost:5000/api';

async function testCommentCount() {
    console.log("1. Posting a test dream...");
    const dreamRes = await fetch(`${API_URL}/dreams`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            content: "Testing persistence...",
            authorName: "Debugger",
            authorUid: "debug-123"
        })
    });
    const dream = await dreamRes.json();
    console.log("Dream posted:", dream._id);

    console.log("2. Fetching dream before comment...");
    const dreams1 = await (await fetch(`${API_URL}/dreams`)).json();
    const d1 = dreams1.find(d => d._id === dream._id);
    console.log("Comment Count (Before):", d1.commentCount);

    console.log("3. Posting a comment...");
    const commentRes = await fetch(`${API_URL}/dreams/${dream._id}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            text: "This is a test echo.",
            authorName: "Debugger"
        })
    });

    if (commentRes.status !== 201) {
        console.error("Failed to post comment:", await commentRes.text());
        return;
    }
    console.log("Comment posted.");

    console.log("4. Fetching dream after comment...");
    const dreams2 = await (await fetch(`${API_URL}/dreams`)).json();
    const d2 = dreams2.find(d => d._id === dream._id);
    console.log("Comment Count (After):", d2.commentCount);

    if (d2.commentCount > d1.commentCount) {
        console.log("SUCCESS: Comment count incremented!");
    } else {
        console.error("FAILURE: Comment count did not increment.");
    }
}

testCommentCount().catch(console.error);
