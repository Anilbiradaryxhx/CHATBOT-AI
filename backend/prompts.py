def build_prompt(history, user_msg):

    messages = [
        {"role": "system", "content": "You are a helpful AI customer support assistant. Answer clearly and politely."}
    ]

    for m in history:
        messages.append({"role": m["role"], "content": m["content"]})

    messages.append({"role": "user", "content": user_msg})

    return messages
