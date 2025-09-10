
import Title from './element/title.jsx';
import Lottie from "lottie-react"
import Animation from "../Animation - 1751121532893.json"
import Loginsignup from './loginsignup/loginsignup.jsx';





    function Auth() {
        return (
          <div style={{ display: 'flex',gap: '0px'  }}>
            <div style={{ marginLeft: '20px' }}>
              <Lottie animationData={Animation} style={{ width: 400, height: 400 }} />
              <Title />
            </div>
            <Loginsignup style={{marginLeft: '-50px'}}/>
        
          </div>
        );
      }

export default Auth;