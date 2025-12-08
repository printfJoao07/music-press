import React, { useMemo } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { WebView } from 'react-native-webview';
import { Note } from '../types';

interface VexFlowScoreProps {
  notes: Note[];
  highlightIndex?: number;
}

export default function VexFlowScore({ notes, highlightIndex = -1 }: VexFlowScoreProps) {
  const htmlContent = useMemo(() => {
    const notesJson = JSON.stringify(notes);
    
    return `
<!DOCTYPE html>
<html>
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <style>
    body {
      margin: 0;
      padding: 20px;
      background-color: #ffffff;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
    }
    #vexflow-container {
      width: 100%;
      max-width: 800px;
      overflow-x: auto;
    }
    .vf-highlighted {
      fill: #4CAF50 !important;
    }
  </style>
</head>
<body>
  <div id="vexflow-container"></div>
  
  <script src="https://unpkg.com/vexflow@4.2.2/build/cjs/vexflow.js"></script>
  <script>
    try {
      const { Factory, Stave, StaveNote, Formatter, Renderer } = Vex.Flow;
      
      const notes = ${notesJson};
      const highlightIndex = ${highlightIndex};
      
      const container = document.getElementById('vexflow-container');
      const width = Math.max(600, notes.length * 80 + 100);
      const height = 200;
      
      const vf = new Factory({
        renderer: { elementId: 'vexflow-container', width, height }
      });
      
      const score = vf.EasyScore();
      const system = vf.System();
      
      // Criar as notas VexFlow
      const vfNotes = notes.map((note, index) => {
        const staveNote = new StaveNote({
          keys: [note.key],
          duration: note.duration,
        });
        
        // Destacar nota atual
        if (index === highlightIndex) {
          staveNote.setStyle({ fillStyle: '#4CAF50', strokeStyle: '#4CAF50' });
        }
        
        return staveNote;
      });
      
      system
        .addStave({
          voices: [
            score.voice(vfNotes, { time: '4/4', strict: false })
          ]
        })
        .addClef('treble');
      
      vf.draw();
      
      // Enviar confirmação de que renderizou
      window.ReactNativeWebView?.postMessage(JSON.stringify({ type: 'rendered' }));
      
    } catch (error) {
      document.body.innerHTML = '<p style="color: red;">Erro ao carregar partitura: ' + error.message + '</p>';
      console.error('VexFlow error:', error);
    }
  </script>
</body>
</html>
    `;
  }, [notes, highlightIndex]);

  if (!notes || notes.length === 0) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#2196F3" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <WebView
        originWhitelist={['*']}
        source={{ html: htmlContent }}
        style={styles.webview}
        scrollEnabled={true}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        onError={(syntheticEvent) => {
          const { nativeEvent } = syntheticEvent;
          console.error('WebView error:', nativeEvent);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 220,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  webview: {
    flex: 1,
    backgroundColor: 'transparent',
  },
});
