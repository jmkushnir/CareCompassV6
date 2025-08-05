async function sendMessage() {
  const input = document.getElementById('input').value;
  const output = document.getElementById('output');

  const response = await fetch("/.netlify/functions/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message: input })
  });

  const data = await response.json();
  output.textContent += `\n\nUser: ${input}\nGPT: ${data.reply}`;
}
