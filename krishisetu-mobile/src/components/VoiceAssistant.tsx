import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import * as Speech from 'expo-speech';
import { api } from '../services/api'; 

export default function NativeVoiceAssistant({ language = 'hi' }) {
  const [inputText, setInputText] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isThinking, setIsThinking] = useState(false);

  const sendToAI = async () => {
    if (!inputText.trim()) return;
    
    setIsThinking(true);
    setAiResponse('Thinking...');
    
    try {
      const res = await api.askVoiceAssistant(inputText, language);
      const answer = res.data.answer;
      setAiResponse(answer);
      setInputText(''); // Clear input 
      
      // Speak the response natively
      Speech.speak(answer, { 
        language: language === 'hi' ? 'hi-IN' : 'en-IN' 
      });
    } catch (error) {
      setAiResponse('Network error.');
    } finally {
      setIsThinking(false);
    }
  };

  return (
    <View style={styles.container}>
      {/* AI Response Popup */}
      {aiResponse ? (
        <View style={styles.popup}>
          <Text style={styles.text}>{aiResponse}</Text>
        </View>
      ) : null}

      {/* Input Row for Smart Keyboard */}
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder={language === 'hi' ? "टाइप करें या कीबोर्ड माइक दबाएं..." : "Ask AI..."}
          placeholderTextColor="#A0A0A0"
          value={inputText}
          onChangeText={setInputText}
          onSubmitEditing={sendToAI}
        />
        <TouchableOpacity 
          onPress={sendToAI} 
          style={styles.sendButton} 
          disabled={isThinking}
        >
          {isThinking ? (
            <ActivityIndicator color="white" size="small" />
          ) : (
            <Text style={styles.sendText}>Send</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { position: 'absolute', bottom: 30, right: 20, alignItems: 'flex-end', zIndex: 9999 },
  popup: { backgroundColor: 'white', padding: 15, borderRadius: 10, marginBottom: 10, elevation: 5, maxWidth: 250 },
  text: { color: '#2B2419', fontSize: 14 },
  inputRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'white', borderRadius: 30, paddingHorizontal: 5, paddingVertical: 5, elevation: 5 },
  input: { flex: 1, minWidth: 150, paddingHorizontal: 15, color: '#2B2419', height: 40 },
  sendButton: { backgroundColor: '#3F6B4A', paddingHorizontal: 15, height: 40, justifyContent: 'center', alignItems: 'center', borderRadius: 20, marginLeft: 5 },
  sendText: { color: 'white', fontWeight: 'bold' }
});