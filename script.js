const contacts = [
    {
      name:"Amit.Kumar",
      message:"Where are you bro?",
      time:"10:45 AM",
      unread:2,
      image:"https://i.pravatar.cc/150?img=1"
    },
    {
      name:"Priya.Sharma",
      message:"Meeting at 5 PM",
      time:"9:30 AM",
      unread:1,
      image:"https://i.pravatar.cc/150?img=5"
    },
    {
      name:"Ravi.Patel",
      message:"Okay done 👍",
      time:"Yesterday",
      unread:0,
      image:"https://i.pravatar.cc/150?img=8"
    },
    {
      name:"Anjali.Verma",
      message:"Send notes please",
      time:"Yesterday",
      unread:4,
      image:"https://i.pravatar.cc/150?img=10"
    },
    {
      name:"Vikram.Reddy",
      message:"Let's go tomorrow",
      time:"Monday",
      unread:0,
      image:"https://i.pravatar.cc/150?img=2"
    },
    {
      name:"jeevan kumar.",
      message:"meet you soon",
      time:"sunday",
      unread:0,
      image:"https://i.pravatar.cc/150?img=12"
    },
    {
      name:"sai.krishna",
      message:"what's up Bro",
      time:"yesterday",
      unread:3,
      image:"https://i.pravatar.cc/150?img=20"
    },
    {
      name:"Srinivas.Chary",
      message:"come to online",
      time:"Today",
      unread:0,
      image:"https://i.pravatar.cc/150?img=18"
    },
    {
      name:"Bharath.",
      message:"Lets watch movie tonight",
      time:"Today",
      unread:2,
      image:"https://i.pravatar.cc/150?img=17"
    },
    {
      name:"Neha.Joshi",
      message:"Typing...",
      time:"Sunday",
      unread:3,
      image:"https://i.pravatar.cc/150?img=15"
    }
  ];
  const contactsContainer =
    document.getElementById("contactsContainer");
  const searchInput =
    document.getElementById("searchInput");
  const micBtn =
    document.getElementById("micBtn");

  // DISPLAY CONTACTS
  function displayContacts(data){
    contactsContainer.innerHTML = "";
    data.forEach(contact => {
      const div = document.createElement("div");
      div.classList.add("contact");
      div.innerHTML = `
        <img src="${contact.image}">
        <div class="contact-info">
          <div class="top-row">
            <div class="name">
              ${contact.name}
            </div>
            <div class="time">
              ${contact.time}
            </div>
          </div>
          <div class="bottom-row">
            <div class="message">
              ${contact.message}
            </div>
            ${
              contact.unread > 0
              ?
              `<div class="badge">${contact.unread}</div>`
              :
              ""
            }
          </div>
        </div>
      `;
      div.addEventListener("click", () => {
        alert(
          "Open chat with " + contact.name
        );
      });
      contactsContainer.appendChild(div);
    });
  }
  displayContacts(contacts);

  // SEARCH
  searchInput.addEventListener("input", () => {
    const value =
      searchInput.value.toLowerCase();
    const filtered =
      contacts.filter(contact =>
        contact.name.toLowerCase().includes(value)
      );
    displayContacts(filtered);
  });

  // VOICE SEARCH
  if('webkitSpeechRecognition' in window){
    const recognition =
      new webkitSpeechRecognition();
    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;
    micBtn.addEventListener("click", () => {
      recognition.start();
      micBtn.classList.add("listening");
    });
    recognition.onresult = (event) => {
      const text =
        event.results[0][0].transcript;
      searchInput.value = text;
      const filtered =
        contacts.filter(contact =>
          contact.name.toLowerCase()
          .includes(text.toLowerCase())
        );
      displayContacts(filtered);
    };
    recognition.onend = () => {
      micBtn.classList.remove("listening");
    };
    recognition.onerror = () => {
      micBtn.classList.remove("listening");
    };
  }
  else{
    alert(
      "Voice recognition not supported in this browser"
    );
  }
