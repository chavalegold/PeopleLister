import React from "react";

class PersonRow extends React.Component {


    getPerson = () => {
        //const { firstName } = this.props.person;
        //const { lastName } = this.props.person;
        //const { age } = this.props.person;

        //const { people } = this.props
    }

    getClassName = (person) => {
        return person.age > 65 ? 'table-danger' : '';
    }

    getContent = () => {
        const { people } = this.props;
        if (!people.length) {
            return <h1>No people yet.</h1>
        }

        return people.map(person => {
            return <tr className="">
                <td>person.firstName</td>
                <td>person.LastName</td>
                <td>person.Age</td>
            </tr>
        })
    }

    render() {
        return <>
            {this.getContent()};
        </>
    }
}

export default PersonRow;