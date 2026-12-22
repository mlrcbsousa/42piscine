char	*ft_strncat(char *dest, char *src, unsigned int nb)
{
	char			*buffer;
	unsigned int	counter;

	buffer = dest;
	while (*buffer != '\0')
		buffer++;
	counter = 0;
	while (*src != '\0' && counter < nb)
	{
		*buffer++ = *src++;
		counter++;
	}
	*buffer = '\0';
	return (dest);
}
