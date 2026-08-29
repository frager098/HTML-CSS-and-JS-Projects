.spinner{
    display: none;
    width: 50px;
    height: 50px;
    border: 6px solid var(--text-secondary);
    border-top: 6px solid var(--background-color-secondary);
    border-radius: 50%;
    margin: 10px auto 20px;
    animation: spin 3s linear infinite;
}

@keyframes spin {
    
    0%{
        transform: rotate(0deg);
    }
    100%{
        transform: rotate(360deg);
    }

}

.coin-container .left-section .coin-info .status .item p.str,
.coin-container .right-section .status .container .item p.str{
    color: var(--text-secondary);
    font-size: 14px;
    width: 42%;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}


Comparison OverviewFeatureJSON.parse().json()What it isA built-in, global JavaScript method.A method on a Response object (e.g., Fetch API).ExecutionSynchronous (blocks code until finished).Asynchronous (returns a Promise).Primary InputA standard JavaScript string containing valid JSON.An HTTP response stream from a network request.Under the HoodEvaluates the string directly.Reads the stream to completion, gets the text, and parses it.