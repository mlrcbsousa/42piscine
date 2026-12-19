#include "../driver.h"

void	ft_putstr(char *str);

int	main(int argc, char **argv)
{
	INPUTS("Hello, world", "", "tab\there");
	for (int i = 0; i < n_in; i++)
	{
		ft_putstr(in[i]);
		write(1, "|\n", 2);
	}
	return (0);
}
