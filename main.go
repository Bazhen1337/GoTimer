package main

import (
	"fmt"
	"sync"
	"time"
)

func main() {
	var timers sync.WaitGroup

	timers.Add(2)

	go func() {
		defer timers.Done()
		countdown("first", 3)
	}()

	go func() {
		defer timers.Done()
		countdown("second", 5)
	}()

	timers.Wait()
}

func countdown(name string, totalSeconds int) {
	for remaining := totalSeconds; remaining > 0; remaining-- {
		percent := (totalSeconds - remaining) * 100 / totalSeconds
		fmt.Printf("%s: %d с | %d%%\n", name, remaining, percent)
		time.Sleep(time.Second)
	}
	fmt.Printf("%s: 0 с | 100%% - Время вышло!\n", name)
}
