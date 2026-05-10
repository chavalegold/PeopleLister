import React from 'react';
import PersonRow from './PersonRow';



class PeopleTable extends React.Component {

    state = {

        firstName = '',
        lastName = '',
        age = '',
        people =[]

    }

    getTable = () => {
        const { people } = this.props;
        if (people.length) {
            return   <>
            <thead>
                    <tr>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Age</th>
                    </tr>
                </thead>
                <tbody>
                   <PersonRow
                        people = {this.props.people}
                   />
                </tbody>
            </>
        }
    }

    onAddClick = () => {
        const copy = [...this.state.people];
        copy.push({
            firstName: this.state.firstName,
            lastName: this.state.lastName,
            age: this.state.age
        });
        this.setState({ people: copy, firstName: '', lastName: '', age: '' });
    }
    
    onClearClick = () => {
        this.setState({ firstName: '', lastName: '', age: '', people: [] });
    }

    render() {
        return <>
            <div className='container mt-5'>
                <div className='col-md-12 flex d-flex justify-content-between'>
                    <PersonForm
                        onAddClick={this.onAddClick}
                        onClearClick={this.onClearClick}
                        firstName={this.state.firstName}
                        lastName={this.state.lastName}
                        age={this.state.age}
                    />
                </div>
                <div>
            <table class="table table-hover table-striped table-bordered">
                {this.getTable()}
            </table>
</div></div>
        </>

    }


}

export default PeopleTable;
