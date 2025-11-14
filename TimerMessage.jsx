import React,{useState} from 'react'

export default function TimerMessage() {
    const [name, setName] = useState("");
  const [delay, setDelay] = useState(5);
  const [isSending, setIsSending] = useState(false);
  const [timerId, setTimerId] = useState(null);
  const [sentMessage, setSentMessage] = useState("");

  const handleSend = () => {
      
    setIsSending(true);
  
    const id = setTimeout(() => {
      setSentMessage(`Thanks ${name}, your message has been sent!`);
      setName("");
      setIsSending(false);
    }, 1000 * delay);

    setTimerId(id);
  };

  const handleCancel = () => {
    if (timerId) clearTimeout(timerId);
    setIsSending(false);
    setSentMessage("Message sending canceled.");
  };

  return (
    <div className="messApp">
  <div className="msg-card">
    <input
      type="text"
      placeholder="Enter your query"
      value={name}
      onChange={(e) => setName(e.target.value)}
      disabled={isSending}
      className="msg-input"
    />

    <input
      type="number"
      placeholder="Delay (seconds)"
      value={delay}
      onChange={(e) => setDelay(e.target.value)}
      disabled={isSending}
      className="msg-input"
    />

    {!isSending ? (
      <button onClick={handleSend} className="msg-btn">
        Send with Delay
      </button>
    ) : (
      <button onClick={handleCancel} className="msg-btn msg-btn-cancel">
        Cancel Sending
      </button>
    )}

    {isSending && (
      <p className="msg-status">Sending query in {delay} seconds...</p>
    )}

    {sentMessage && (
      <div className="msg-response">
        <h3>Response</h3>
        <p>{sentMessage}</p>
      </div>
    )}
  </div>
</div>

  );
}
