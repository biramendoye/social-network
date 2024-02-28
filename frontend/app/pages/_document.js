// pages/_document.js

import Document, { Html, Head, Main, NextScript } from 'next/document';

class MyDocument extends Document {
  render() {
    return (
      <Html>
        <Head>
          {/* Inclure Bootstrap via une balise <script> */}
          <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
          <script src="https://cdn.jsdelivr.net/npm/jquery/dist/jquery.min.js"></script>
          <script src="https://cdn.jsdelivr.net/npm/magnific-popup@1.1.0/dist/jquery.magnific-popup.min.js"></script>
          <script src="https://cdn.jsdelivr.net/npm/jquery-nice-select@1.1.0/js/jquery.nice-select.min.js"></script>
          <script src=" https://cdn.jsdelivr.net/npm/wowjs@1.1.3/dist/wow.min.js "></script>
          <script src="../public/assets/js/plugin/apexcharts.js"></script>
          <script src="../public/assets/js/plugin/plyr.js"></script>
          <script src="../public/assets/js/plugin/slick.js"></script>
          <script src="../public/assets/js/plugin/plugin.js"></script>
          <script src="../public/assets/js/main.js"></script>
          
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default MyDocument;
