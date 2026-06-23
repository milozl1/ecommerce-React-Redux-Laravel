import React from 'react';
import { Navbar, FormControl, FormGroup, Nav, NavDropdown, MenuItem, Button, Glyphicon, DropdownButton, InputGroup } from 'react-bootstrap';
import { Link, withRouter } from 'react-router-dom';
import ShoppingCart from '../components/ShoppingCart';
import { connect } from 'react-redux';
import Popover, {PopoverAnimationVertical} from 'material-ui/Popover';
import Menu from 'material-ui/Menu';
import MenuItemMUI from 'material-ui/MenuItem';
import Divider from 'material-ui/Divider';

class Header extends React.Component{

    state = {
        isOpenDevelopment: false,
        isOpenDesign: false,
        isOpenBusiness: false,
        placeholder: "Search All",
        searchMenuItems: ["Development", "Design", "Business"],
        dropDownSelected: "All",
        searchBoxText: "",
        shoppingCartOpen: false,
        menuItemMUI: ["Log In", "Register"],
        open: false
    };

    categoryStateChangeHelper = (t) => {
        switch(t.toLowerCase()){
            case 'development':
                this.setState((prevState) => {
                    return {
                        placeholder: "Search Development",
                        searchMenuItems:
                            prevState.searchMenuItems.concat(prevState.dropDownSelected).filter((menuItem) => (
                                menuItem !== "Development"
                            )),
                        dropDownSelected: "Development"
                    }
                });
                break;
            case 'design':
                this.setState((prevState) => {
                    return {
                        placeholder: "Search Design",
                        searchMenuItems: prevState.searchMenuItems.concat(prevState.dropDownSelected).filter((menuItem) => (
                            menuItem !== "Design"
                        )),
                        dropDownSelected: "Design"
                    }
                });
                break;
            case 'business':
                this.setState((prevState) => {
                    return {
                        placeholder: "Search Business",
                        searchMenuItems: prevState.searchMenuItems.concat(prevState.dropDownSelected).filter((menuItem) => (
                            menuItem !== "Business"
                        )),
                        dropDownSelected: "Business"
                    }
                });
                break;
            default:
                this.setState((prevState) => {
                    return {
                        placeholder: "Search All",
                        searchMenuItems: prevState.searchMenuItems.concat(prevState.dropDownSelected).filter((menuItem) => (
                            menuItem !== "All"
                        )),
                        dropDownSelected: "All"
                    }
                });
                break;
        }
    };

    changeMenuMUIOptionsAuthenticated = () => {
        this.setState(() => ({menuItemMUI: ["My account", "My Orders", "Divider", "Log out"]}));
    };

    changeMenuMUIOptionsUnauthenticated = () => {
        this.setState(() => ({menuItemMUI: ["Log In", "Register"]}));
    };

    componentWillReceiveProps(nextProps){
        let currentPath = this.props.location.pathname.toString();
        let nextPath = nextProps.location.pathname.toString();
        if(currentPath !== nextPath || this.props.authentication.isAuthenticated !== nextProps.authentication.isAuthenticated){
            // path is been changed
            let t = nextPath.split('/',2)[1];
            this.categoryStateChangeHelper(t);
            if(nextProps.authentication.isAuthenticated){
                this.changeMenuMUIOptionsAuthenticated();
            }
            else{
                this.changeMenuMUIOptionsUnauthenticated();
            }
        }
    }

    componentDidMount(){
        if(this.props.authentication.isAuthenticated){
            this.changeMenuMUIOptionsAuthenticated();
        }
        else{
            this.changeMenuMUIOptionsUnauthenticated();
        }
    }



    categoryOnHoverIn = (e) => {
        switch(e.target.id){
            case "development-nav-dropdown":{
                this.setState({ isOpenDevelopment: true });
                break;
            }
            case "design-nav-dropdown":{
                this.setState({ isOpenDesign: true });
                break;
            }
            case "business-nav-dropdown":{
                this.setState({ isOpenBusiness: true });
                break;
            }
        }

    };

    categoryOnHoverOut = () => {
        this.setState(() => {
           return {
               isOpenDevelopment: false,
               isOpenDesign: false,
               isOpenBusiness: false
           }
        });

    };

    categoryClickHandler = (routeName) => {
        this.props.history.push(routeName);
    };

    onSearchFormSubmit = (e) => {
        e.preventDefault();
        let searchCategorySelected = this.state.dropDownSelected;
        let searchQuery = this.state.searchBoxText;
        if(searchQuery.length > 1){
            this.props.history.push("/search/"+searchCategorySelected.toLowerCase()+"/"+searchQuery);
        }
        else{
            this.input.focus();
        }

    };

    menuOptionsClick = (menuItemName) => {
        this.setState(() => ({open: false}));
        const url = "/".concat(menuItemName.split(" ").join("").toLowerCase());
        this.props.history.push(url);
    };

    searchBoxChange = (e) => {
        let searchBoxText = e.target.value;
        if(searchBoxText.length < 25){
            this.setState(() => ({searchBoxText}));
        }
    };

    searchCategoryChange = (selectedCategory) => {
        this.categoryStateChangeHelper(selectedCategory);
    };

    shoppingCartModalShow = () => {
        this.setState(() => ({shoppingCartOpen: true}));
    };

    shoppingCartModalHide = () => {
        this.setState(() => ({shoppingCartOpen: false}));
    };

    handleUserAccountClick = (event) => {
        // This prevents ghost click.
        event.preventDefault();

        this.setState({
            open: true,
            anchorEl: event.currentTarget,
        });
    };

    handleUserAccountClose = () => {
        this.setState({
            open: false,
        });
    };

    render(){
        let shoppingCartTotal = this.props.shoppingCart ? this.props.shoppingCart.reduce((accumulator, item) => {
            return accumulator + item.quantity;
        }, 0) : 0;
        return (
            <Navbar>
                <Navbar.Header>
                    <Navbar.Brand>
                        <Link to="/">EduCourses</Link>
                    </Navbar.Brand>
                    <Navbar.Toggle />
                </Navbar.Header>
                <Navbar.Collapse>
                    <Nav>
                        <NavDropdown
                            title="Development"
                            id="development-nav-dropdown"
                            onMouseEnter = { this.categoryOnHoverIn }
                            onMouseLeave = { this.categoryOnHoverOut }
                            open={ this.state.isOpenDevelopment }
                            onClick={() => this.categoryClickHandler("/development")}
                            noCaret
                        >
                            <MenuItem onClick={() => this.categoryClickHandler("/development/webdevelopment")}>Web Development</MenuItem>
                            <MenuItem onClick={() => this.categoryClickHandler("/development/mobileapps")}>Mobile Apps</MenuItem>
                            <MenuItem onClick={() => this.categoryClickHandler("/development/datascience")}>Data Science</MenuItem>
                            <MenuItem onClick={() => this.categoryClickHandler("/development/gamedevelopment")}>Game Development</MenuItem>
                        </NavDropdown>

                        <NavDropdown
                            title="Design"
                            id="design-nav-dropdown"
                            onMouseEnter = { this.categoryOnHoverIn }
                            onMouseLeave = { this.categoryOnHoverOut }
                            open={ this.state.isOpenDesign }
                            onClick={() => this.categoryClickHandler("/design")}
                            noCaret
                        >
                            <MenuItem onClick={() => this.categoryClickHandler("/design/graphicdesign")}>Graphic Design</MenuItem>
                            <MenuItem onClick={() => this.categoryClickHandler("/design/uiux")}>UI/UX</MenuItem>
                            <MenuItem onClick={() => this.categoryClickHandler("/design/animation")}>Animation</MenuItem>
                            <MenuItem onClick={() => this.categoryClickHandler("/design/illustration")}>Illustration</MenuItem>
                        </NavDropdown>

                        <NavDropdown
                            title="Business"
                            id="business-nav-dropdown"
                            onMouseEnter = { this.categoryOnHoverIn }
                            onMouseLeave = { this.categoryOnHoverOut }
                            open={ this.state.isOpenBusiness }
                            onClick={() => this.categoryClickHandler("/business")}
                            noCaret
                        >
                            <MenuItem onClick={() => this.categoryClickHandler("/business/entrepreneurship")}>Entrepreneurship</MenuItem>
                            <MenuItem onClick={() => this.categoryClickHandler("/business/marketing")}>Marketing</MenuItem>
                            <MenuItem onClick={() => this.categoryClickHandler("/business/finance")}>Finance</MenuItem>
                            <MenuItem onClick={() => this.categoryClickHandler("/business/management")}>Management</MenuItem>
                        </NavDropdown>

                    </Nav>
                    <div className={"pull-right display-header-right"}>
                    <Navbar.Form>
                        <form onSubmit={this.onSearchFormSubmit}>
                        <FormGroup>
                            <InputGroup>
                            <FormControl type="text"
                                         placeholder={this.state.placeholder}
                                         value={this.state.searchBoxText}
                                         onChange={this.searchBoxChange}
                                         inputRef={ref => { this.input = ref; }}
                            />
                            <DropdownButton
                                componentClass={InputGroup.Button}
                                id="input-dropdown-addon"
                                title={this.state.dropDownSelected}
                            >
                                {
                                    this.state.searchMenuItems.map((menuItem) => (
                                        <MenuItem key={menuItem}
                                                  onSelect={() => this.searchCategoryChange(menuItem)}>{menuItem}</MenuItem>
                                    ))
                                }
                            </DropdownButton>
                            </InputGroup>
                            <Button type="submit"><Glyphicon glyph={"search"}/></Button>
                            <Button onClick={this.shoppingCartModalShow} bsStyle={"link"}>
                                <Glyphicon glyph={"shopping-cart"} className={"cart-symbol-size"}/>
                                {shoppingCartTotal > 0 &&
                                    <span className="badge custom-cart-badge">
                                        {shoppingCartTotal}
                                    </span>
                                }
                            </Button>
                            <div className={"inline-div-display"}>
                                <Button
                                    onClick={this.handleUserAccountClick}
                                    bsStyle={"link"}
                                ><Glyphicon glyph={"user"} className={"cart-symbol-size"}/></Button>
                                <Popover
                                    open={this.state.open}
                                    anchorEl={this.state.anchorEl}
                                    anchorOrigin={{horizontal: 'left', vertical: 'bottom'}}
                                    targetOrigin={{horizontal: 'left', vertical: 'top'}}
                                    onRequestClose={this.handleUserAccountClose}
                                    animation={PopoverAnimationVertical}
                                >
                                    <Menu>
                                        {this.state.menuItemMUI.map((item, key) => {
                                            if(item === "Divider"){
                                                return <Divider className={"menuDivider"} key={key}/>
                                            }
                                            return <MenuItemMUI primaryText={item} key={key} onClick={() => this.menuOptionsClick(item)}/>
                                        })}
                                    </Menu>
                                </Popover>
                            </div>
                        </FormGroup>
                        </form>
                    </Navbar.Form>
                    <ShoppingCart handleClose={this.shoppingCartModalHide} show={this.state.shoppingCartOpen}/>
                    </div>
                </Navbar.Collapse>
            </Navbar>
        )
    }
}

const mapStateToProps = (state) => {
    return {
        shoppingCart: state.shoppingCart,
        authentication: state.authentication
    };
};

export default connect(mapStateToProps)(withRouter(Header));