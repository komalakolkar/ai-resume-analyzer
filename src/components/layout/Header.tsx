import { IoLogoOctocat } from "react-icons/io";
import { CgProfile } from "react-icons/cg";

const Header = () => {
  return (
    <header>
      <h1 className="header"> <IoLogoOctocat /> AI Resume Analyzer</h1>
      <div>
        <span><CgProfile /></span>
      </div>
    </header>
  )
}
export default Header;