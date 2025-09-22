import React, { useEffect, useState } from 'react';
import { Box } from '@/components/common/Layout/Box';
import WebView from 'react-native-webview';
import { useTheme } from '@react-navigation/native';
import { FontSize } from '@/theme/fonts';

type ContentWebViewProps = {
  font: string;
  fontScale: number;
  content?: string;
};

const ContentWebView: React.FC<ContentWebViewProps> = ({
  font,
  fontScale,
  content,
}) => {
  const webViewRef = React.useRef<WebView>(null);
  const { colors } = useTheme();
  const [webViewHeight, setWebViewHeight] = useState(100);

  const injectedJS = `
    function sendHeight() {
      const height = document.documentElement.scrollHeight || document.body.scrollHeight;
      window.ReactNativeWebView.postMessage(JSON.stringify({ height }));
    }
    window.addEventListener('load', sendHeight);
    window.addEventListener('resize', sendHeight);
    setTimeout(sendHeight, 100);
    true;
  `;

  const htmlContent = `
    <html>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Lato:ital,wght@0,100;0,300;0,400;0,700;0,900;1,100;1,300;1,400;1,700;1,900&family=Montserrat:ital,wght@0,100..900;1,100..900&family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&family=Roboto:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet">
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0">
        <style>
          html, body {
            margin: 0;
            padding: 0;
            width: 100% !important;
            max-width: 100% !important;
            overflow-x: hidden !important;
          }
          body {
            font-size: ${FontSize.LARGE * fontScale}px;
            font-family: '${font}', sans-serif;
            line-height: ${FontSize.LARGE * fontScale * 1.5}px;
            color: ${colors.textSecondary};
            background-color: ${colors.backgroundNews};
            -webkit-user-select: text;
            user-select: text;
            -webkit-touch-callout: default;
          }
          a {
            color: ${colors.link};
            text-decoration: underline;
          }
          p {
            margin: 0 0 16px;
          }
          img, video, table {
            max-width: 100% !important;
            height: auto !important;
          }
          * {
            box-sizing: border-box;
          }
        </style>
      </head>
      <body>
        ${content || ''}
      </body>
    </html>
  `;

  useEffect(() => {
    setWebViewHeight(1);
    setTimeout(() => {
      webViewRef.current?.injectJavaScript(`sendHeight(); true;`);
    }, 50);
  }, [font, fontScale]);

  return (
    <Box mb={32} height={webViewHeight}>
      <WebView
        originWhitelist={['*']}
        style={{
          width: '100%',
          height: webViewHeight,
          backgroundColor: colors.backgroundNews,
        }}
        source={{ html: htmlContent }}
        javaScriptEnabled
        injectedJavaScript={injectedJS}
        onMessage={event => {
          try {
            const { height } = JSON.parse(event.nativeEvent.data);
            if (height) setWebViewHeight(height);
          } catch (err) {
            console.warn('parse error', err, event.nativeEvent.data);
          }
        }}
        scrollEnabled={false}
      />
    </Box>
  );
};

export default ContentWebView;
