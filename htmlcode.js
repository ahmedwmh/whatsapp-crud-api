```js

<div class="user-card">
        <div class="user-info">
          <h3>${safeName}</h3>
          <p class="user-phone">📱 ${safePhone}</p>
        </div>
        <div class="user-actions">
          <button onclick="sendMessage('${safePhone.replace(/'/g, "\\'")}')" class="btn-send" title="Send Message">💬 Send</button>
          <button onclick="editUser(${user.id})" class="btn-edit" title="Edit User">✏️ Edit</button>
          <button onclick="deleteUser(${user.id})" class="btn-delete" title="Delete User">🗑️ Delete</button>
        </div>
</div>



```