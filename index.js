const Notification = props => {
  const {name, text, url} = props

  return (
    <div className='container'>
      <img src={url} />
      <p className={name}>{text}</p>
    </div>
  )
}

const element = (
  <div>
    <h1 className='main-heading'>Notifications</h1>
    <div className='d-flex flex-row'>
      <Notification
        name='blue'
        text='Information Message'
        url='https://assets.ccbp.in/frontend/react-js/primary-icon-img.png'
      />
      <Notification
        name='green'
        text='Success Message'
        url='https://assets.ccbp.in/frontend/react-js/success-icon-img.png'
      />
      <Notification
        name='yellow'
        text='Warning Message'
        url='https://assets.ccbp.in/frontend/react-js/warning-icon-img.png'
      />
      <Notification
        name='red'
        text='Error Message'
        url='https://assets.ccbp.in/frontend/react-js/danger-icon-img.png'
      />
    </div>
  </div>
)

ReactDOM.render(element, document.getElementById('root'))
