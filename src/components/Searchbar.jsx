import { Component } from 'react';

export default class Searchbar extends Component {
  state = {
    query: ''
  };

  handleChange = (e) => {
    this.setState({ query: e.target.value });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    const trimmedQuery = this.state.query.trim();
    
    if (trimmedQuery === '') {
      alert('Введіть пошуковий запит!');
      return;
    }

    this.props.onSubmit(trimmedQuery);
    this.setState({ query: '' });
  };

  render() {
    return (
      <header className="searchbar">
        <form className="form" onSubmit={this.handleSubmit}>
          <button type="submit" className="button">
            <span className="button-label">Search</span>
          </button>

          <input
            className="input"
            type="text"
            autoComplete="off"
            autoFocus
            placeholder="Search images and photos"
            value={this.state.query}
            onChange={this.handleChange}
          />
        </form>
      </header>
    );
  }
}