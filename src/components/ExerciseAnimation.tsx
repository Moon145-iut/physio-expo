import React from 'react';
import { View } from 'react-native';
import { WebView } from 'react-native-webview';

/**
 * A simple wrapper around WebView to render Lottie animations. Instead of
 * relying on the native lottie-react-native package (which isn’t available
 * in Expo Go without a custom dev client), this component embeds
 * lottie-web inside an HTML page and loads the animation via fetch.
 *
 * @param jsonUrl A URL pointing to a Lottie JSON animation. This can be
 *                hosted remotely (e.g. on LottieFiles) or served locally.
 * @param width   Width of the animation viewport. Defaults to 200.
 * @param height  Height of the animation viewport. Defaults to 200.
 */
export default function ExerciseAnimation({
  jsonUrl,
  width = 200,
  height = 200,
}: {
  jsonUrl: string;
  width?: number;
  height?: number;
}) {
  // Construct an HTML document that loads the Lottie library from a CDN and then
  // fetches the animation JSON. This keeps the React Native side simple and
  // avoids bundling large JavaScript files into the native bundle. The JSON
  // itself is fetched at runtime and rendered in an SVG container. The body
  // styles remove default margins to ensure the animation fills its view.
  const html = `<!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <style>
          html, body {
            margin: 0;
            padding: 0;
            background-color: transparent;
            width: 100%;
            height: 100%;
            overflow: hidden;
          }
          #lottie {
            width: 100%;
            height: 100%;
          }
        </style>
        <!-- Load the lottie-web player from a CDN. This script is relatively
             small (~30 KB) and allows us to render Lottie animations in a
             WebView without adding native dependencies. -->
        <script src="https://cdnjs.cloudflare.com/ajax/libs/bodymovin/5.9.6/lottie.min.js"></script>
      </head>
      <body>
        <div id="lottie"></div>
        <script>
          // Fetch the animation JSON and initialize the player once loaded.
          fetch('${jsonUrl}')
            .then(function (res) { return res.json(); })
            .then(function (data) {
              lottie.loadAnimation({
                container: document.getElementById('lottie'),
                renderer: 'svg',
                loop: true,
                autoplay: true,
                animationData: data,
              });
            })
            .catch(function (err) {
              console.error('Error loading Lottie animation:', err);
            });
        </script>
      </body>
    </html>`;

  return (
    <WebView
      originWhitelist={['*']}
      source={{ html }}
      style={{ width, height, backgroundColor: 'transparent' }}
    />
  );
}