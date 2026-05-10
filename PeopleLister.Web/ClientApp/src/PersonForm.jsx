import React from 'react';

class PersonForm extends React.Component {
    state = {

    }



    render() {
        <div className="row bg-light p-4 rounded mb-3">
            <div className="col-md-3">
                <input type="text" placeholder="First Name" name="firstName" className="form-control" value={this.props.firstName} fdprocessedid="8pall" />
            </div>
            <div className="col-md-3">
                <input type="text" placeholder="Last Name" name="lastName" className="form-control" value={thsi.props.lastName} fdprocessedid="c5oji" />
            </div>
            <div className="col-md-3">
                <input type="text" placeholder="Age" name="age" className="form-control" value={this.props.age} fdprocessedid="4dfqm" />
            </div>
            <div className="col-md-1">
                <button onClick={this.props.onAddClick} className="btn btn-primary" fdprocessedid="6da6kf">Add</button>
            </div>
            <div className="col-md-2">
                <button onClick={this.props.onClearClick} className="btn btn-warning ml-3" fdprocessedid="cmlt8c">Clear All</button>
            </div>
        </div>
    }


}

export default PersonForm;

