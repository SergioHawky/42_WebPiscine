#!/bin/bash

if [ $# == 0 ]; then
	echo "No arguments supplied"
	exit 0
fi
for arg in "${@:1:3}"; do
	printf "%s\n" "$arg"
done
