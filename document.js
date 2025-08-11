document.getElementById('collaboratorForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const formData = new FormData(this);
    const data = Object.fromEntries(formData);

    // Simulate sending data to the server
    console.log('Collaborator Registration:', data);

    alert('Thank you for registering as a collaborator! We will contact you soon.');
    this.reset();
});