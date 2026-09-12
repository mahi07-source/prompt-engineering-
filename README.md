# prompt-engineering-
Unit 1 mcq 

function createQuizForm() {

  const form = FormApp.create("Generative AI & Prompt Engineering Quiz");

  form.setIsQuiz(true);
  form.setDescription("A quiz on Generative AI, LLMs, NLP and Prompt Engineering.");

  const questions = [
    {
      question: "What does LLM stand for?",
      options: [
        "Large Language Model",
        "Long Learning Machine",
        "Large Logic Machine",
        "Language Learning Model"
      ],
      answer: "Large Language Model"
    },
    {
      question: "What is Generative AI?",
      options: [
        "AI that only analyzes existing data",
        "AI that creates new content",
        "AI that only performs calculations",
        "AI used only for robotics"
      ],
      answer: "AI that creates new content"
    },
    {
      question: "Which of the following is an example of an LLM?",
      options: [
        "ChatGPT",
        "Calculator",
        "Bluetooth",
        "Google Maps"
      ],
      answer: "ChatGPT"
    },
    {
      question: "What type of content can Generative AI create?",
      options: [
        "Only text",
        "Only images",
        "Only audio",
        "Text, images, audio, and more"
      ],
      answer: "Text, images, audio, and more"
    },
    {
      question: "What is the main purpose of Prompt Engineering?",
      options: [
        "To repair computer hardware",
        "To design effective instructions for AI",
        "To increase internet speed",
        "To create computer networks"
      ],
      answer: "To design effective instructions for AI"
    },
    {
      question: "What is a prompt?",
      options: [
        "A computer virus",
        "An instruction or input given to an AI model",
        "A programming language",
        "A type of database"
      ],
      answer: "An instruction or input given to an AI model"
    },
    {
      question: "Why is a clear prompt important?",
      options: [
        "It helps the AI understand the user's requirement",
        "It makes the computer faster",
        "It increases storage space",
        "It prevents internet connection"
      ],
      answer: "It helps the AI understand the user's requirement"
    },
    {
      question: "Which is an important component of an effective prompt?",
      options: [
        "Clarity",
        "Ambiguity",
        "Random words",
        "Unrelated information"
      ],
      answer: "Clarity"
    },
    {
      question: "What is the role of context in a prompt?",
      options: [
        "It provides relevant background information",
        "It deletes previous information",
        "It shuts down the AI",
        "It changes the computer's hardware"
      ],
      answer: "It provides relevant background information"
    },
    {
      question: "Which prompt is more effective?",
      options: [
        "Explain.",
        "Tell me something.",
        "Explain the concept of Generative AI in simple words with two examples.",
        "AI?"
      ],
      answer: "Explain the concept of Generative AI in simple words with two examples."
    },
    {
      question: "What does NLP stand for?",
      options: [
        "Natural Language Processing",
        "New Learning Program",
        "Network Language Protocol",
        "Natural Logic Programming"
      ],
      answer: "Natural Language Processing"
    },
    {
      question: "How do LLMs primarily process human language?",
      options: [
        "By learning patterns from large amounts of text data",
        "By manually reading every sentence",
        "By using only mathematical calculators",
        "By connecting to a printer"
      ],
      answer: "By learning patterns from large amounts of text data"
    },
    {
      question: "What is a token in an LLM?",
      options: [
        "A unit of text processed by the model",
        "A computer password",
        "A hardware component",
        "An internet cable"
      ],
      answer: "A unit of text processed by the model"
    },
    {
      question: "What is an AI hallucination?",
      options: [
        "When AI produces incorrect or made-up information",
        "When AI stops working permanently",
        "When AI improves its hardware",
        "When AI connects to Wi-Fi"
      ],
      answer: "When AI produces incorrect or made-up information"
    },
    {
      question: "Which technique asks an AI to solve a problem by showing examples?",
      options: [
        "Few-shot prompting",
        "Random prompting",
        "Hardware prompting",
        "Zero-data prompting"
      ],
      answer: "Few-shot prompting"
    },
    {
      question: "What is zero-shot prompting?",
      options: [
        "Giving the AI a task without providing examples",
        "Giving the AI many examples",
        "Using zero words in a prompt",
        "Turning off the AI"
      ],
      answer: "Giving the AI a task without providing examples"
    },
    {
      question: "What is the purpose of specifying a role in a prompt?",
      options: [
        "To guide the AI's perspective and style of response",
        "To increase computer RAM",
        "To change the operating system",
        "To delete the conversation"
      ],
      answer: "To guide the AI's perspective and style of response"
    },
    {
      question: "Which of the following is a good role-based prompt?",
      options: [
        "You are a professor. Explain photosynthesis in simple words.",
        "Photosynthesis.",
        "Do it.",
        "Explain something."
      ],
      answer: "You are a professor. Explain photosynthesis in simple words."
    },
    {
      question: "What is an iterative approach in prompt engineering?",
      options: [
        "Improving the prompt based on the AI's response",
        "Using the same prompt forever",
        "Deleting all prompts",
        "Avoiding AI completely"
      ],
      answer: "Improving the prompt based on the AI's response"
    },
    {
      question: "Which practice can improve the quality of an AI response?",
      options: [
        "Giving clear instructions and desired output format",
        "Using vague instructions",
        "Providing unrelated information",
        "Leaving the task undefined"
      ],
      answer: "Giving clear instructions and desired output format"
    }
  ];

  // Add all questions to the Google Form
  questions.forEach(function(q) {

    const item = form.addMultipleChoiceItem();

    const choices = q.options.map(function(option) {
      return item.createChoice(option, option === q.answer);
    });

    item.setTitle(q.question);
    item.setChoices(choices);
    item.setRequired(true);
    item.setPoints(1);

  });

  Logger.log("Google Form created successfully!");
  Logger.log("Form URL: " + form.getPublishedUrl());
}