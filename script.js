      const bg = document.body.style;
      let themestate = true;

      document.querySelector('#theme-change').addEventListener('click', () => {
        if (themestate === true) {
          console.log('dark theme');
          bg.backgroundColor="indigo"
          bg.color="white"
          themestate = false;
        } else {
          console.log('light theme');
          bg.backgroundColor="pink"
          bg.color="black"
          themestate = true;
        }
      });